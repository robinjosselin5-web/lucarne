#!/usr/bin/env bash
# Sauvegarde de la base Lucarne. Lancé chaque nuit par le cron de l'utilisateur deploy.
# Garde 14 jours de sauvegardes dans /opt/lucarne/backups.
set -euo pipefail
umask 077

BACKUP_DIR=/opt/lucarne/backups
KEEP_DAYS=14
FILE="$BACKUP_DIR/lucarne-$(date +%F-%H%M).sql.gz"

mkdir -p "$BACKUP_DIR"
cd /opt/lucarne

docker compose exec -T database sh -c \
  'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" exec mysqldump -uroot --single-transaction --routines --databases "$MYSQL_DATABASE"' \
  | gzip > "$FILE.tmp"
mv "$FILE.tmp" "$FILE"

find "$BACKUP_DIR" -name 'lucarne-*.sql.gz' -mtime +"$KEEP_DAYS" -delete

echo "$(date -Is) sauvegarde OK : $FILE ($(du -h "$FILE" | cut -f1))"