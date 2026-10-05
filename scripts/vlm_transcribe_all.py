#!/usr/bin/env python3
"""
VLM Transcriber for Kill Team 2024 Rules and Datacards.
Supports both Chinese (cn) and English (en) rules transcription.
Uses Volcengine Ark OpenAI-compatible endpoint with multimodal vision model.
Loads credentials directly from /home/wei/work/shadow_agent/.env without touching other code.
Runs with concurrent.futures.ThreadPoolExecutor(max_workers=8) and requests.
"""

import os
import sys
import json
import time
import random
import base64
import argparse
import subprocess
import re
from io import BytesIO
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from PIL import Image
import requests


def get_api_credentials():
    """Retrieve Ark / Volcengine credentials from env or .env files."""
    api_key = os.environ.get('VOLCENGINE_CHAT_KEY') or os.environ.get('ARK_API_KEY')
    api_url = os.environ.get('VOLCENGINE_CHAT_URL', 'https://ark.cn-beijing.volces.com/api/v3/chat/completions')

    if not api_key:
        for possible_env in [Path('.env'), Path('../.env'), Path('/home/wei/work/shadow_agent/.env')]:
            if possible_env.exists():
                try:
                    with open(possible_env, 'r', encoding='utf-8') as f:
                        for line in f:
                            line = line.strip()
                            if not line or line.startswith('#'): continue
                            if '=' in line:
                                k, v = line.split('=', 1)
                                if k.strip() in ('VOLCENGINE_CHAT_KEY', 'ARK_API_KEY') and not api_key:
                                    api_key = v.strip()
                                elif k.strip() == 'VOLCENGINE_CHAT_URL':
                                    api_url = v.strip()
                except Exception:
                    pass
            if api_key:
                break

    return api_url, api_key

API_URL, API_KEY = get_api_credentials()
MODEL_NAME = "doubao-seed-2-1-turbo-260628"

PAGE_PROMPT_EN = """You are an expert Warhammer 40,000 Kill Team (2024 / 3rd edition) rules and datacard transcriber.
Transcribe all content visible on this page image with 100% precision.
Do NOT summarize, invent, or omit any rules, weapons, stats, keywords, or text.

Formatting requirements:
1. If this page has Kill Team rules:
   - Output Kill Team Composition (exact list and numbers, options, selection restrictions).
   - Output Archetypes (e.g. INFILTRATION, RECON, SECURITY, SEEK & DESTROY).
   - Output Faction Rules (full title and complete unabridged text).
   - Output Strategic Ploys (title, CP cost e.g. (1 CP), flavor text, and complete rules).
   - Output Firefight Ploys (title, CP cost e.g. (1 CP), flavor text, and complete rules).
   - Output Faction Equipment (title, EP cost e.g. (2 EP), and complete rules).
   - Output Marker / Token Guide or Errata if present.

2. If this page has Operative Datacards:
   For every operative card visible on this page:
   - Operative Name
   - Core Stats: APL, Move, Save, Wounds
   - Weapons: ATK, HIT, DMG, and all Weapon Rules (e.g. Ceaseless, Range 8", Piercing 1, etc.)
   - Abilities: Full ability name and complete rules text.
   - Unique Actions: Full action name, AP cost (e.g. 1 AP), and complete rules text.
   - Keywords: Complete list of all keywords.

Output pure Markdown only. Do NOT include any conversational preamble or postscript (e.g. no "Here is the transcription...").
"""

PAGE_PROMPT_CN = """你是战锤40K杀戮小队（Kill Team 2024 / 第3版）官方中文规则与特工数据卡专家转录员。
请以100%的极高准确度，将此页面图片中的所有可见文本转录为纯Markdown。
必须严格保留图片中的简体中文（及专有英文代号/术语），严禁总结、严禁臆测、严禁遗漏任何属性、武器、规则或文字。

格式要求：
1. 若本页包含小队/阵营规则：
   - 小队构成（Kill Team Composition）：包含完整的特工选取数量、限制条件及可选装备。
   - 阵营原型（Archetypes）：如 SECURITY (防守), SEEK & DESTROY (搜寻与歼灭), INFILTRATION (渗透), RECON (侦察) 等。
   - 阵营规则（Faction Rules）：完整标题及一字不落的规则全文。
   - 战略计谋（Strategic Ploys）：完整标题、CP消耗（如 [1 CP]）、背景风味描述及完整规则条款。
   - 交战计谋（Firefight Ploys）：完整标题、CP消耗（如 [1 CP]）、背景风味描述及完整规则条款。
   - 阵营装备（Faction Equipment）：完整名称、EP点数（如 (2 EP)）及完整效果描述。
   - 标志物/指示物指南（Tokens / Markers）或说明（若有）。

2. 若本页包含特工数据卡（Operative Datacards）：
   对页面中可见的每一张特工卡（正面数据与背面能力）：
   - 特工名称（Operative Name，如：星际战士连长、仲裁者炮手、歼灭者狙击手等）
   - 基础属性：APL（行动点上限）、移动（Move）、豁免（Save）、耐伤（Wounds）
   - 武器表格：包含 攻击（ATK）、命中（HIT）、伤害（DMG）、武器规则（如：洪流 1"、爆炸 2"、穿刺 1、致命 5+、关键穿刺 1 等）
   - 能力（Abilities）：完整能力名称及完整规则文本。
   - 独有行动（Unique Actions）：完整行动名称、AP消耗（如 1 AP）及完整效果描述。
   - 关键词（Keywords）：完整的关键词列表（如：死亡天使、帝国、阿斯塔特特修会、仲裁者、炮手）。

请仅输出纯Markdown格式文本。不要包含任何对话式前言或后记。
"""

MAX_WORKERS = 8
TIMEOUT_SECONDS = 180

def get_session():
    s = requests.Session()
    s.trust_env = False
    return s

def encode_image(img_path: Path, max_dim: int = 1400) -> str:
    """Resize image to reasonable dimension to keep payload small and fast while preserving text legibility."""
    with Image.open(img_path) as im:
        if im.mode != 'RGB':
            im = im.convert('RGB')
        im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
        buf = BytesIO()
        im.save(buf, format='JPEG', quality=85)
        return base64.b64encode(buf.getvalue()).decode('utf-8')

def ensure_preview_images(slug: str, lang: str = "cn") -> list[Path]:
    """Ensure all pages for a faction are rasterized into preview images."""
    pdf_path = Path(f"rules_cache/{lang}/{slug}.pdf")
    preview_dir = Path(f"rules_cache/preview_{lang}/{slug}")
    preview_dir.mkdir(parents=True, exist_ok=True)

    images = sorted(preview_dir.glob("page-*.jpg"), key=lambda p: int(re.search(r'\d+', p.stem).group()))
    if not images:
        images = sorted(preview_dir.glob("page-*.png"), key=lambda p: int(re.search(r'\d+', p.stem).group()))

    if not pdf_path.exists():
        print(f"[{slug}] Warning: PDF not found at {pdf_path}", file=sys.stderr)
        return images

    pdf_pages = 0
    try:
        out = subprocess.check_output(["pdfinfo", str(pdf_path)], text=True)
        for line in out.splitlines():
            if line.startswith("Pages:"):
                pdf_pages = int(line.split()[1])
                break
    except Exception:
        pdf_pages = len(images)

    if len(images) < pdf_pages:
        print(f"[{slug}] Rasterizing {pdf_pages} pages from {pdf_path} (JPEG, 150 DPI)...")
        prefix = str(preview_dir / "page")
        subprocess.run(["pdftoppm", "-jpeg", "-r", "150", str(pdf_path), prefix], check=True)
        images = sorted(preview_dir.glob("page-*.jpg"), key=lambda p: int(re.search(r'\d+', p.stem).group()))

    return images

def transcribe_page_task(args):
    slug, page_path, cache_file, lang = args
    if cache_file.exists() and cache_file.stat().st_size > 100:
        return slug, page_path, True, cache_file.read_text(encoding='utf-8')

    # Add slight jitter before initial call
    time.sleep(random.uniform(0.1, 1.2))

    img_b64 = encode_image(page_path)
    prompt = PAGE_PROMPT_CN if lang == "cn" else PAGE_PROMPT_EN

    payload = {
        "model": MODEL_NAME,
        "messages": [{
            "role": "user",
            "content": [
                {"type": "text", "text": prompt},
                {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{img_b64}"}}
            ]
        }],
        "max_tokens": 3000,
        "temperature": 0.1,
        "thinking": {"type": "disabled"}
    }

    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }

    session = get_session()
    max_retries = 4
    for attempt in range(max_retries):
        try:
            resp = session.post(API_URL, headers=headers, json=payload, timeout=TIMEOUT_SECONDS)
            if resp.status_code == 200:
                data = resp.json()
                text = data['choices'][0]['message']['content'].strip()
                cache_file.parent.mkdir(parents=True, exist_ok=True)
                cache_file.write_text(text, encoding='utf-8')
                print(f"[{slug}] Transcribed {page_path.name} ({len(text)} chars)")
                return slug, page_path, True, text
            else:
                print(f"[{slug}] Error on {page_path.name} (attempt {attempt+1}): HTTP {resp.status_code}: {resp.text[:120]}", file=sys.stderr)
        except Exception as e:
            print(f"[{slug}] Exception on {page_path.name} (attempt {attempt+1}): {e}", file=sys.stderr)
        time.sleep(2 * (attempt + 1) + random.uniform(0.5, 2.0))
    return slug, page_path, False, ""

def compile_team_markdown(slug: str, lang: str, valid_pages: list):
    cache_dir = Path(f"rules_cache/transcription_cache_{lang}/{slug}")
    combined_parts = [f"# {slug.replace('-', ' ').upper()} ({lang.upper()})\n"]
    
    missing_pages = 0
    for p in valid_pages:
        cfile = cache_dir / f"{p.stem}.md"
        if cfile.exists() and cfile.stat().st_size > 100:
            text = cfile.read_text(encoding='utf-8')
            combined_parts.append(f"\n<!-- Source: {p.name} -->\n" + text)
        else:
            missing_pages += 1
            
    out_dir = Path("data/transcriptions_cn") if lang == "cn" else Path("data/transcriptions")
    out_dir.mkdir(parents=True, exist_ok=True)
    final_output_path = out_dir / f"{slug}.md"

    if missing_pages == 0:
        final_text = "\n".join(combined_parts)
        final_output_path.write_text(final_text, encoding='utf-8')
        print(f"[{slug}] COMPILED -> {final_output_path} ({len(final_text)} chars, 100% complete)")
    else:
        print(f"[{slug}] SKIPPING COMPILE: missing {missing_pages}/{len(valid_pages)} pages. Will retry next run.")

def transcribe_teams(target_teams: list[str] = None, lang: str = "cn", workers: int = MAX_WORKERS, force: bool = False) -> list[str]:
    """Transcribes Kill Team PDFs using VLM. Returns list of compiled team slugs."""
    source_pdf_dir = Path(f"rules_cache/{lang}")
    if not source_pdf_dir.exists():
        print(f"ERROR: Source PDF directory {source_pdf_dir} does not exist!", file=sys.stderr)
        return []

    available_teams = sorted([p.stem for p in source_pdf_dir.glob("*.pdf")])
    if target_teams:
        teams_to_run = [t for t in target_teams if t in available_teams]
        if not teams_to_run:
            print(f"No matching teams found in {target_teams}. Available: {available_teams[:5]}...", file=sys.stderr)
            return []
    else:
        teams_to_run = available_teams

    print(f"[*] Language: {lang.upper()}")
    print(f"[*] Teams to process ({len(teams_to_run)}): {', '.join(teams_to_run[:8])}{' ...' if len(teams_to_run) > 8 else ''}")

    all_tasks = []
    team_pages_map = {}

    for slug in teams_to_run:
        valid_pages = ensure_preview_images(slug, lang)
        team_pages_map[slug] = valid_pages

        cache_dir = Path(f"rules_cache/transcription_cache_{lang}/{slug}")
        cache_dir.mkdir(parents=True, exist_ok=True)

        for p in valid_pages:
            cfile = cache_dir / f"{p.stem}.md"
            if force and cfile.exists():
                cfile.unlink()
            all_tasks.append((slug, p, cfile, lang))

    print(f"[*] Total pages to transcribe: {len(all_tasks)}")

    # Loop until all pending tasks are completed
    while True:
        pending_tasks = [t for t in all_tasks if not (t[2].exists() and t[2].stat().st_size > 100)]
        cached_count = len(all_tasks) - len(pending_tasks)
        print(f"[*] Progress: {cached_count}/{len(all_tasks)} pages cached ({len(pending_tasks)} remaining)")

        if not pending_tasks:
            print("[*] All pages successfully transcribed and cached!")
            break

        _, current_api_key = get_api_credentials()
        if not current_api_key:
            print("ERROR: VOLCENGINE_CHAT_KEY or ARK_API_KEY not found in environment or .env file!", file=sys.stderr)
            print("Please set export VOLCENGINE_CHAT_KEY='your-key' to run VLM transcription.", file=sys.stderr)
            return []

        print(f"[*] Starting batch of {len(pending_tasks)} pages with {workers} workers...")
        start_time = time.time()
        completed_count = 0
        failed_count = 0

        with ThreadPoolExecutor(max_workers=workers) as executor:
            future_to_task = {executor.submit(transcribe_page_task, task): task for task in pending_tasks}
            for future in as_completed(future_to_task):
                completed_count += 1
                slug, p, success, text = future.result()
                if not success:
                    failed_count += 1
                elapsed = time.time() - start_time
                rate = completed_count / elapsed if elapsed > 0 else 0
                remaining = (len(pending_tasks) - completed_count) / rate if rate > 0 else 0
                if completed_count % 5 == 0 or completed_count == len(pending_tasks):
                    print(f"[{completed_count}/{len(pending_tasks)}] Processed in {elapsed:.1f}s (~{remaining:.0f}s left in current pass, {failed_count} failed)")

        if failed_count > 0:
            print(f"[!] Warning: {failed_count} pages failed in this pass. Pausing 3s before retrying...")
            time.sleep(3)
        else:
            break

    print("[*] Compiling completed team markdowns...")
    compiled_slugs = []
    for slug in teams_to_run:
        compile_team_markdown(slug, lang, team_pages_map[slug])
        out_dir = Path("data/transcriptions_cn") if lang == "cn" else Path("data/transcriptions")
        if (out_dir / f"{slug}.md").exists():
            compiled_slugs.append(slug)
    print(f"[*] {len(compiled_slugs)} team transcriptions ready!")
    return compiled_slugs

def main():
    parser = argparse.ArgumentParser(description="VLM Transcriber for Kill Team 2024 Rules and Datacards.")
    parser.add_argument("--lang", choices=["cn", "en"], default="cn", help="Language of source PDFs (default: cn)")
    parser.add_argument("--teams", nargs="*", help="Specific team slugs to process (e.g. angels-of-death). Default: all")
    parser.add_argument("--workers", type=int, default=MAX_WORKERS, help=f"Max concurrent workers (default: {MAX_WORKERS})")
    parser.add_argument("--force", action="store_true", help="Force re-transcription of cached pages")
    args = parser.parse_args()

    transcribe_teams(target_teams=args.teams, lang=args.lang, workers=args.workers, force=args.force)

if __name__ == "__main__":
    main()
