#!/usr/bin/env bash
# ==============================================================================
# Kill Team 2024 - Daily Automated Rule Update & Pipeline Job
# ==============================================================================
# Usage:
#   ./scripts/daily_update_job.sh
# Or as a crontab entry (e.g. daily at 04:00 AM):
#   0 4 * * * /home/wei/work/I-forgot-the-KT-goals/scripts/daily_update_job.sh >> /home/wei/work/I-forgot-the-KT-goals/logs/cron.log 2>&1
# ==============================================================================

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WORKSPACE_ROOT="$(dirname "$SCRIPT_DIR")"
LOGS_DIR="$WORKSPACE_ROOT/logs"
mkdir -p "$LOGS_DIR"

TIMESTAMP="$(date '+%Y-%m-%d %H:%M:%S')"
LOG_FILE="$LOGS_DIR/pipeline_daily_$(date '+%Y%m%d').log"

echo "[$TIMESTAMP] Starting Kill Team rule update check..." >> "$LOG_FILE"

cd "$WORKSPACE_ROOT"

# Ensure venv python exists
PYTHON_BIN="$WORKSPACE_ROOT/.venv/bin/python"
if [ ! -x "$PYTHON_BIN" ]; then
    echo "[$TIMESTAMP] [ERROR] Virtualenv python not found at $PYTHON_BIN" >> "$LOG_FILE"
    exit 1
fi

# Run pipeline check-and-run (checks official Warhammer Community API, runs if updates exist)
"$PYTHON_BIN" "$WORKSPACE_ROOT/scripts/pipeline.py" check-and-run >> "$LOG_FILE" 2>&1
EXIT_CODE=$?

END_TIME="$(date '+%Y-%m-%d %H:%M:%S')"
if [ $EXIT_CODE -eq 0 ]; then
    echo "[$END_TIME] [SUCCESS] Kill Team pipeline check-and-run completed successfully." >> "$LOG_FILE"
else
    echo "[$END_TIME] [FAILED] Kill Team pipeline exited with error code $EXIT_CODE." >> "$LOG_FILE"
fi

exit $EXIT_CODE
