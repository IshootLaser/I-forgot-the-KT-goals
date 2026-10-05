#!/usr/bin/env python3
"""
Kill Team 2024 Rule Scraper, Transcription & Build Pipeline.
Master orchestrator for automated and manual rule updates:
- Queries official Warhammer Community downloads API.
- Detects updates/errata against local cache.
- Downloads updated rule PDFs (both Chinese and English).
- Executes multimodal VLM transcription on new/changed rules.
- Builds data/teams.json and assets/js/teams-data.js.
- Generates golden-template faction tracker pages and directory.
- Runs verification QA tests.
"""

import argparse
import os
import sys
import time
import subprocess
from pathlib import Path
from typing import List, Optional

# Add project root to sys.path
PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

from scripts.crawl_faction_rules import check_for_updates, crawl
from scripts.vlm_transcribe_all import transcribe_teams
from scripts.build_full_database import build_all_teams
from scripts.generate_team_pages import generate as generate_pages


def log(msg: str):
    timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
    print(f"[{timestamp}] {msg}", flush=True)


def run_pipeline(
    teams: Optional[List[str]] = None,
    lang: str = "cn",
    force: bool = False,
    skip_scrape: bool = False,
    skip_transcribe: bool = False,
    skip_build: bool = False,
    skip_generate: bool = False,
    run_tests: bool = True
) -> bool:
    """Executes the complete rule update pipeline."""
    log("=======================================================")
    log("   KILL TEAM 2024 AUTOMATED RULE PIPELINE INITIATED    ")
    log("=======================================================")

    updated_teams = teams or []

    # -------------------------------------------------------------
    # STAGE 1: SCRAPE & DETECT CHANGES
    # -------------------------------------------------------------
    if not skip_scrape:
        log("[STAGE 1/5] Checking official Warhammer Community API for updates...")
        has_updates, detected_updates, remote_teams = check_for_updates(cache_dir=str(PROJECT_ROOT / "rules_cache"))

        if not teams and not force:
            if not has_updates:
                log("[STAGE 1/5] All local faction rule PDFs match the official website. No new updates.")
                updated_teams = []
            else:
                log(f"[STAGE 1/5] Discovered {len(detected_updates)} team(s) with official updates: {', '.join(detected_updates)}")
                updated_teams = detected_updates
        elif force and not teams:
            updated_teams = list(remote_teams.keys())
            log(f"[STAGE 1/5] Force mode: Processing all {len(updated_teams)} teams.")

        if updated_teams:
            log(f"[STAGE 1/5] Downloading rule PDFs for: {', '.join(updated_teams[:8])}{' ...' if len(updated_teams) > 8 else ''}")
            downloaded, cached = crawl(
                lang_choice="all",
                output_dir=str(PROJECT_ROOT / "rules_cache"),
                target_teams=updated_teams,
                force=force
            )
            log(f"[STAGE 1/5] Download step complete: {downloaded} downloaded, {cached} cached.")
    else:
        log("[STAGE 1/5] Scrape step skipped per flag.")
        if not updated_teams and not force:
            # If not specified, look for teams with missing transcriptions
            avail_pdfs = sorted([p.stem for p in (PROJECT_ROOT / "rules_cache" / lang).glob("*.pdf")])
            updated_teams = [
                slug for slug in avail_pdfs
                if not (PROJECT_ROOT / f"data/transcriptions_{lang}" / f"{slug}.md").exists()
            ]

    # -------------------------------------------------------------
    # STAGE 2: MULTIMODAL VLM TRANSCRIPTION
    # -------------------------------------------------------------
    if not skip_transcribe:
        log(f"[STAGE 2/5] Running Multimodal VLM transcription for language '{lang}'...")
        if updated_teams:
            log(f"            Target teams ({len(updated_teams)}): {', '.join(updated_teams[:8])}")
            compiled = transcribe_teams(target_teams=updated_teams, lang=lang, force=force)
            log(f"[STAGE 2/5] VLM transcription completed: {len(compiled)} team markdowns compiled.")
        else:
            log("[STAGE 2/5] No target teams require transcription.")
    else:
        log("[STAGE 2/5] VLM transcription step skipped per flag.")

    # -------------------------------------------------------------
    # STAGE 3: COMPILE FULL DATABASE
    # -------------------------------------------------------------
    if not skip_build:
        log("[STAGE 3/5] Parsing markdown transcriptions and compiling database...")
        build_all_teams()
        log(f"[STAGE 3/5] data/teams.json and assets/js/teams-data.js compiled successfully.")
    else:
        log("[STAGE 3/5] Database build step skipped per flag.")

    # -------------------------------------------------------------
    # STAGE 4: GENERATE GOLDEN TEMPLATE UI PAGES
    # -------------------------------------------------------------
    if not skip_generate:
        log("[STAGE 4/5] Generating standalone faction pages and directory...")
        generate_pages()
        log("[STAGE 4/5] All 48 faction HTML pages in teams/ refreshed with Golden Template.")
    else:
        log("[STAGE 4/5] Page generation step skipped per flag.")

    # -------------------------------------------------------------
    # STAGE 5: AUTOMATED QA TEST SUITE
    # -------------------------------------------------------------
    if run_tests:
        log("[STAGE 5/5] Running automated verification test suite...")
        python_bin = PROJECT_ROOT / ".venv/bin/python"
        test_script = PROJECT_ROOT / "tests/test_team_trackers.py"

        if python_bin.exists() and test_script.exists():
            res = subprocess.run([str(python_bin), str(test_script)], cwd=str(PROJECT_ROOT))
            if res.returncode != 0:
                log("[STAGE 5/5] [FAIL] Verification test suite failed!")
                return False
            log("[STAGE 5/5] [PASS] Verification test suite passed with 0 errors!")
        else:
            log("[STAGE 5/5] Warning: .venv/bin/python or test script not found, skipped testing.")

    log("=======================================================")
    log("   KILL TEAM 2024 PIPELINE COMPLETED SUCCESSFULLY!    ")
    log("=======================================================")
    return True


def main():
    parser = argparse.ArgumentParser(
        description="Kill Team 2024 Rule Scraping, Transcription & Page Building Pipeline",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Usage Examples:
  # Daily check (exit code 0 = up-to-date, exit code 2 = updates detected)
  python scripts/pipeline.py check

  # Daily check-and-run (only executes pipeline if official website updated)
  python scripts/pipeline.py check-and-run

  # Run pipeline for a specific team
  python scripts/pipeline.py run --team angels-of-death

  # Force complete re-scrape, re-transcribe, and re-build
  python scripts/pipeline.py run --force

  # Re-build database and regenerate all HTML pages without re-downloading
  python scripts/pipeline.py build
"""
    )

    subparsers = parser.add_subparsers(dest="command", help="Pipeline action to execute")

    # Command: check
    sub_check = subparsers.add_parser("check", help="Check official Warhammer Community API for rule updates")
    sub_check.add_argument("--cache-dir", default="rules_cache", help="Local cache directory")

    # Command: check-and-run
    sub_car = subparsers.add_parser("check-and-run", help="Check for updates and automatically run pipeline if changes found")
    sub_car.add_argument("--lang", choices=["cn", "en"], default="cn", help="Language for transcription (default: cn)")
    sub_car.add_argument("--no-tests", action="store_true", help="Skip running test verification suite")

    # Command: run
    sub_run = subparsers.add_parser("run", help="Run the full pipeline")
    sub_run.add_argument("--teams", nargs="*", help="Specific team slugs to process")
    sub_run.add_argument("--lang", choices=["cn", "en"], default="cn", help="Language for transcription (default: cn)")
    sub_run.add_argument("--force", action="store_true", help="Force re-download and re-transcribe")
    sub_run.add_argument("--skip-scrape", action="store_true", help="Skip checking and downloading PDFs")
    sub_run.add_argument("--skip-transcribe", action="store_true", help="Skip VLM transcription")
    sub_run.add_argument("--no-tests", action="store_true", help="Skip running test suite")

    # Command: scrape
    sub_scrape = subparsers.add_parser("scrape", help="Run only the official rules scraper and PDF downloader")
    sub_scrape.add_argument("--teams", nargs="*", help="Specific team slugs to download")
    sub_scrape.add_argument("--lang", choices=["cn", "en", "all"], default="all", help="Language to download (default: all)")
    sub_scrape.add_argument("--force", action="store_true", help="Force re-download")

    # Command: transcribe
    sub_trans = subparsers.add_parser("transcribe", help="Run only the VLM transcription step")
    sub_trans.add_argument("--teams", nargs="*", help="Specific team slugs to transcribe")
    sub_trans.add_argument("--lang", choices=["cn", "en"], default="cn", help="Language to transcribe (default: cn)")
    sub_trans.add_argument("--workers", type=int, default=8, help="Number of worker threads (default: 8)")
    sub_trans.add_argument("--force", action="store_true", help="Force re-transcribe existing cache")

    # Command: build
    sub_build = subparsers.add_parser("build", help="Recompile database and regenerate HTML pages")
    sub_build.add_argument("--no-tests", action="store_true", help="Skip running tests after build")

    # Command: test
    sub_test = subparsers.add_parser("test", help="Run Playwright QA and unit test suite")
    sub_test.add_argument("--qa", action="store_true", help="Run full Playwright screenshot QA across all 48 pages")

    args = parser.parse_args()

    # Default action if no subcommand provided: display help
    if not args.command:
        parser.print_help()
        sys.exit(0)

    if args.command == "check":
        has_updates, updated_slugs, remote_teams = check_for_updates(cache_dir=args.cache_dir)
        if has_updates:
            print(f"\n[UPDATES FOUND] {len(updated_slugs)} team(s) have updates or missing files:")
            for s in updated_slugs:
                t = remote_teams.get(s, {})
                print(f"  - {s} ({t.get('title_en')} / {t.get('title_cn')})")
            sys.exit(2)
        else:
            print("\n[UP-TO-DATE] All faction rules match official website.")
            sys.exit(0)

    elif args.command == "check-and-run":
        has_updates, updated_slugs, _ = check_for_updates(cache_dir="rules_cache")
        if not has_updates:
            log("[CHECK] Everything is up-to-date with official website. No work needed.")
            sys.exit(0)
        log(f"[CHECK] Updates discovered for {len(updated_slugs)} teams! Launching update pipeline...")
        success = run_pipeline(teams=updated_slugs, lang=args.lang, run_tests=not args.no_tests)
        sys.exit(0 if success else 1)

    elif args.command == "run":
        success = run_pipeline(
            teams=args.teams,
            lang=args.lang,
            force=args.force,
            skip_scrape=args.skip_scrape,
            skip_transcribe=args.skip_transcribe,
            run_tests=not args.no_tests
        )
        sys.exit(0 if success else 1)

    elif args.command == "scrape":
        crawl(lang_choice=args.lang, target_teams=args.teams, force=args.force)

    elif args.command == "transcribe":
        transcribe_teams(target_teams=args.teams, lang=args.lang, workers=args.workers, force=args.force)

    elif args.command == "build":
        log("[BUILD] Compiling database from data/transcriptions...")
        build_all_teams()
        log("[BUILD] Regenerating all faction HTML pages...")
        generate_pages()
        if not args.no_tests:
            log("[TEST] Running unit tests...")
            subprocess.run([str(PROJECT_ROOT / ".venv/bin/python"), str(PROJECT_ROOT / "tests/test_team_trackers.py")], check=True)
        log("[BUILD] Build finished successfully.")

    elif args.command == "test":
        log("[TEST] Running unit & integration tests...")
        subprocess.run([str(PROJECT_ROOT / ".venv/bin/python"), str(PROJECT_ROOT / "tests/test_team_trackers.py")], check=True)
        if args.qa:
            log("[QA] Running comprehensive Playwright QA across all pages...")
            subprocess.run([str(PROJECT_ROOT / ".venv/bin/python"), str(PROJECT_ROOT / "tests/qa_all_pages.py")], check=True)


if __name__ == "__main__":
    main()
