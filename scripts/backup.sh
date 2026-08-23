#!/usr/bin/env bash
set -euo pipefail
STAMP=$(date +"%Y%m%d_%H%M%S")
DEST="/var/backups/autism-erp"
mkdir -p "$DEST"
pg_dump "$DATABASE_URL" | gzip > "$DEST/db_$STAMP.sql.gz"
find "$DEST" -type f -mtime +14 -delete
echo "Backup created: $DEST/db_$STAMP.sql.gz"
