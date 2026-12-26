#!/usr/bin/env bash
#
# export-cv.sh: publishable PDFs of the CV. Run with: pnpm cv
#
# For the Indonesian and the English tab of the CV (a Google Doc):
#   1. download that one tab as .docx
#   2. remove the phone number from the downloaded copy (the Google Doc is never changed)
#   3. convert it to public/cv-id.pdf or public/cv-en.pdf
# Then it checks each PDF and stops with an error, leaving the old files in place, if one still
# contains a phone number, contains text of the "Master" tabs, or is longer than two pages.
#
# The document id comes from CV_DOC_ID in .env.local, which git ignores: this repository is public,
# and anyone with the id can open the whole document, phone number included.
# The document must be readable by link while this runs ("Anyone with the link: Viewer").
#
# Requires curl, zip, unzip, LibreOffice (soffice), and poppler (pdftotext, pdfinfo).
set -euo pipefail

cd "$(dirname "$0")/.."
[ -f .env.local ] && . ./.env.local
: "${CV_DOC_ID:?Add CV_DOC_ID=... to .env.local (the long id in the Google Doc address)}"

PHONE='\+?62[0-9 -]{8,}|08[0-9 -]{8,}'
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

fail() {
  echo "export-cv: $1" >&2
  exit 1
}

export_tab() {
  local name=$1 tab=$2 file="$work/$1.docx" pdf="$work/$1.pdf"

  curl -fsSL --max-time 30 -o "$file" \
    "https://docs.google.com/document/d/$CV_DOC_ID/export?format=docx&tab=$tab" ||
    fail "download failed for $name; is the document readable by link?"
  unzip -tq "$file" >/dev/null 2>&1 || fail "$name is not a .docx; is the document readable by link?"

  mkdir -p "$work/$name/word"
  unzip -p "$file" word/document.xml | sed -E "s/ \| ($PHONE)( \| )/\2/g" >"$work/$name/word/document.xml"
  (cd "$work/$name" && zip -q "$file" word/document.xml)

  soffice --headless "-env:UserInstallation=file://$work/profile" \
    --convert-to pdf --outdir "$work" "$file" >/dev/null 2>&1 || fail "LibreOffice failed on $name"

  local text pages
  text=$(pdftotext -layout "$pdf" -)
  pages=$(pdfinfo "$pdf" | awk '/^Pages/ {print $2}')
  grep -q 'FRENALDY' <<<"$text" || fail "$name.pdf does not look like the CV"
  ! grep -Eq "$PHONE" <<<"$text" || fail "$name.pdf still contains a phone number"
  ! grep -Eq 'MASTER BAHASA|ENGLISH MASTER' <<<"$text" || fail "$name.pdf contains a Master tab"
  [ "$pages" -le 2 ] || fail "$name.pdf has $pages pages"
  echo "$name.pdf: $pages page(s), no phone number"
}

export_tab cv-id t.m0tcgyu4idb9
export_tab cv-en t.f8g2dvxk2o6g
mv "$work/cv-id.pdf" "$work/cv-en.pdf" public/
