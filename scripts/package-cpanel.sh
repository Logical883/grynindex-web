#!/bin/sh
# Builds the site and packs everything that goes into cPanel's public_html into one zip:
# the built site (with .htaccess and 404.html) plus the enquiry endpoint (api/).
# The raw photo drop (public/assets, ~400 MB) is left out; only optimised copies ship.
set -e
cd "$(dirname "$0")/.."
npm run build
OUT=deploy
STAGE="$OUT/public_html"
rm -rf "$OUT"
mkdir -p "$STAGE/api"
rsync -a --exclude '/assets/ABUJA EDU' --exclude '/assets/Covenant Uni Photos' --exclude '/assets/LBU Lagos' \
  --exclude '/assets/LBU Lagos 2' --exclude '/assets/Testimonial.jpg' --exclude '.DS_Store' dist/ "$STAGE/"
cp server/enquiry.php server/lib.php server/crm-retry.php server/config.sample.php "$STAGE/api/"
(cd "$STAGE" && zip -qr ../grynindex-public_html.zip . -x '.DS_Store')
echo "Package: $OUT/grynindex-public_html.zip ($(du -h "$OUT/grynindex-public_html.zip" | cut -f1))"
