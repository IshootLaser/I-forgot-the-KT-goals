#!/usr/bin/env python3
"""
Kill Team Faction Rules Crawler & Change Detector.
Fetches official Kill Team faction rules from Warhammer Community downloads API.
Supports English and Chinese downloads, cross-referencing, change detection, and local caching.
"""

import argparse
import json
import os
import sys
import time
import urllib.request
from pathlib import Path
from typing import Dict, List, Any, Tuple

API_URL = "https://www.warhammer-community.com/api/search/downloads/"
CDN_BASE = "https://assets.warhammer-community.com/"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
    "Content-Type": "application/json"
}


def query_official_api(language: str) -> List[Dict[str, Any]]:
    """Query Warhammer Community downloads API for Kill Team team rules."""
    # API expects language as "english" or "chinese"
    lang_param = "chinese" if language in ("cn", "chinese") else "english"
    payload = {
        "index": "downloads_v2",
        "searchTerm": "",
        "gameSystem": "kill-team",
        "language": lang_param
    }
    req = urllib.request.Request(API_URL, data=json.dumps(payload).encode("utf-8"), headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as resp:
        if resp.status != 200:
            raise RuntimeError(f"API returned HTTP {resp.status}")
        data = json.loads(resp.read().decode("utf-8"))
        hits = data.get("hits", [])
        return [h for h in hits if "team-rules" in h.get("download_categories", [])]


def load_cached_manifest(cache_dir: Path) -> Dict[str, Any]:
    """Load existing manifest.json if present."""
    m_path = cache_dir / "manifest.json"
    if m_path.exists():
        try:
            with open(m_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception as e:
            print(f"[!] Warning reading manifest: {e}", file=sys.stderr)
    return {"generated_at": None, "total_teams": 0, "teams": {}}


def check_for_updates(cache_dir: str = "rules_cache") -> Tuple[bool, List[str], Dict[str, Any]]:
    """
    Checks the official Warhammer Community API against the local manifest.
    Returns (has_updates, updated_team_slugs, remote_manifest_teams).
    """
    c_dir = Path(cache_dir)
    local_manifest = load_cached_manifest(c_dir)
    local_teams = local_manifest.get("teams", {})

    print("[*] Checking official Warhammer Community API for rule updates...")
    en_hits = query_official_api("english")
    cn_hits = query_official_api("chinese")

    remote_teams = {}

    for t in en_hits:
        slug = t["id"].get("slug")
        file_name = t["id"].get("file")
        remote_teams[slug] = {
            "slug": slug,
            "title_en": t.get("title"),
            "title_cn": None,
            "file_en": file_name,
            "url_en": CDN_BASE + file_name if file_name else None,
            "file_cn": None,
            "url_cn": None,
            "file_size_en": t["id"].get("file_size"),
            "file_size_cn": None,
            "last_updated_en": t["id"].get("last_updated"),
            "last_updated_cn": None,
            "topics": [topic.get("title") for topic in t["id"].get("topics", []) if isinstance(topic, dict)]
        }

    for t in cn_hits:
        slug = t["id"].get("slug")
        file_name = t["id"].get("file")
        if slug not in remote_teams:
            remote_teams[slug] = {
                "slug": slug,
                "title_en": None,
                "title_cn": t.get("title"),
                "file_en": None,
                "url_en": None,
                "file_cn": file_name,
                "url_cn": CDN_BASE + file_name if file_name else None,
                "file_size_en": None,
                "file_size_cn": t["id"].get("file_size"),
                "last_updated_en": None,
                "last_updated_cn": t["id"].get("last_updated"),
                "topics": [topic.get("title") for topic in t["id"].get("topics", []) if isinstance(topic, dict)]
            }
        else:
            remote_teams[slug]["title_cn"] = t.get("title")
            remote_teams[slug]["file_cn"] = file_name
            remote_teams[slug]["url_cn"] = CDN_BASE + file_name if file_name else None
            remote_teams[slug]["file_size_cn"] = t["id"].get("file_size")
            remote_teams[slug]["last_updated_cn"] = t["id"].get("last_updated")

    updated_slugs = []

    for slug, r_data in remote_teams.items():
        if slug not in local_teams:
            print(f"  [+] New team discovered: {slug} ({r_data.get('title_en')})")
            updated_slugs.append(slug)
            continue

        l_data = local_teams[slug]
        # Check if file name, size, or last_updated changed
        en_changed = (r_data.get("file_en") != l_data.get("file_en") or
                      r_data.get("last_updated_en") != l_data.get("last_updated_en"))
        cn_changed = (r_data.get("file_cn") != l_data.get("file_cn") or
                      r_data.get("last_updated_cn") != l_data.get("last_updated_cn"))

        # Also check if local PDF files actually exist on disk
        en_pdf = c_dir / "en" / f"{slug}.pdf"
        cn_pdf = c_dir / "cn" / f"{slug}.pdf"
        missing_file = not (en_pdf.exists() and cn_pdf.exists())

        if en_changed or cn_changed or missing_file:
            reason = []
            if en_changed: reason.append("EN rules updated")
            if cn_changed: reason.append("CN rules updated")
            if missing_file: reason.append("local PDF missing")
            print(f"  [!] Update detected for {slug}: {', '.join(reason)}")
            updated_slugs.append(slug)

    has_updates = len(updated_slugs) > 0
    return has_updates, updated_slugs, remote_teams


def download_file(url: str, dest_path: str, force: bool = False) -> bool:
    """Download a file with atomic rename. Returns True if downloaded, False if skipped."""
    if os.path.exists(dest_path) and os.path.getsize(dest_path) > 0 and not force:
        return False

    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    temp_path = dest_path + ".tmp"
    req = urllib.request.Request(url, headers={"User-Agent": HEADERS["User-Agent"]})

    with urllib.request.urlopen(req, timeout=60) as resp, open(temp_path, "wb") as out_f:
        chunk_size = 64 * 1024
        while True:
            chunk = resp.read(chunk_size)
            if not chunk:
                break
            out_f.write(chunk)

    os.replace(temp_path, dest_path)
    return True


def crawl(lang_choice: str = "all", output_dir: str = "rules_cache", target_teams: List[str] = None, force: bool = False, delay: float = 0.1) -> Tuple[int, int]:
    """Crawl and download Kill Team faction rule PDFs."""
    root_dir = Path(output_dir)
    root_dir.mkdir(parents=True, exist_ok=True)

    has_updates, updated_slugs, remote_teams = check_for_updates(str(root_dir))
    
    if target_teams:
        slugs_to_download = [s for s in target_teams if s in remote_teams]
    elif force:
        slugs_to_download = list(remote_teams.keys())
    else:
        slugs_to_download = updated_slugs

    if not slugs_to_download:
        print("[*] All local faction rule PDFs are fully up-to-date with official website.")
        return 0, 0

    print(f"[*] Downloading rule PDFs for {len(slugs_to_download)} team(s)...")

    langs = []
    if lang_choice in ("cn", "all"): langs.append("cn")
    if lang_choice in ("en", "all"): langs.append("en")

    downloaded_total = 0
    skipped_total = 0

    for l in langs:
        l_dir = root_dir / l
        l_dir.mkdir(parents=True, exist_ok=True)
        url_key = f"url_{l}"

        for idx, slug in enumerate(slugs_to_download, 1):
            t_info = remote_teams.get(slug, {})
            url = t_info.get(url_key)
            name = t_info.get(f"title_{l}") or slug
            if not url:
                continue

            dest_pdf = l_dir / f"{slug}.pdf"
            try:
                downloaded = download_file(url, str(dest_pdf), force=force)
                size_mb = dest_pdf.stat().st_size / (1024 * 1024)
                if downloaded:
                    downloaded_total += 1
                    print(f"  [{l.upper()}] [{idx}/{len(slugs_to_download)}] [DOWNLOADED] {name} ({slug}) -> {size_mb:.2f} MB")
                else:
                    skipped_total += 1
                    print(f"  [{l.upper()}] [{idx}/{len(slugs_to_download)}] [CACHED] {name} ({slug}) -> {size_mb:.2f} MB")
                time.sleep(delay)
            except Exception as e:
                print(f"  [{l.upper()}] [{idx}/{len(slugs_to_download)}] [ERROR] Failed {name} ({url}): {e}", file=sys.stderr)

    # Save updated manifest
    manifest_path = root_dir / "manifest.json"
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump({
            "generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "total_teams": len(remote_teams),
            "teams": remote_teams
        }, f, indent=2, ensure_ascii=False)

    print(f"[*] Updated manifest written to {manifest_path} ({len(remote_teams)} teams indexed).")
    return downloaded_total, skipped_total


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Kill Team Faction Rules Crawler & Updater")
    parser.add_argument("--check-only", action="store_true", help="Only check for updates against official website and exit")
    parser.add_argument("--lang", choices=["cn", "en", "all"], default="all", help="Language to download (default: all)")
    parser.add_argument("--teams", nargs="*", help="Specific team slugs to download")
    parser.add_argument("--output-dir", default="rules_cache", help="Cache directory (default: rules_cache)")
    parser.add_argument("--force", action="store_true", help="Force re-download of existing files")
    args = parser.parse_args()

    if args.check_only:
        has_updates, updated_slugs, _ = check_for_updates(args.output_dir)
        if has_updates:
            print(f"\n[UPDATE FOUND] {len(updated_slugs)} team(s) have updates or missing files:")
            for s in updated_slugs:
                print(f"  - {s}")
            sys.exit(2)
        else:
            print("\n[UP-TO-DATE] No updates found. Local cache matches official rules.")
            sys.exit(0)
    else:
        crawl(lang_choice=args.lang, output_dir=args.output_dir, target_teams=args.teams, force=args.force)
