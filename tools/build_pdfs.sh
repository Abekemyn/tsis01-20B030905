#!/usr/bin/env bash
# Build submission/01_Report.pdf and submission/03_AI_Evidence.pdf from the Markdown docs.
# Pipeline: Markdown -> HTML (pandoc) -> PDF (headless Chrome print-to-pdf). No LaTeX needed.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/submission"
TMP="$(mktemp -d)"
CHROME="/usr/bin/google-chrome-stable"

cat > "$TMP/report.css" <<'CSS'
body{font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif;font-size:12px;line-height:1.5;color:#111;max-width:820px;margin:20px auto;padding:0 18px}
h1{font-size:20px;border-bottom:2px solid #333;padding-bottom:4px;margin-top:0;page-break-before:always}
h1:first-of-type{page-break-before:avoid}
h2{font-size:15px;margin-top:18px}
h3{font-size:13px}
table{border-collapse:collapse;width:100%;font-size:10.5px;margin:8px 0}
th,td{border:1px solid #bbb;padding:4px 6px;text-align:left;vertical-align:top}
th{background:#f0f0f0}
code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:10.5px}
pre{background:#f5f5f5;padding:8px;border-radius:4px;white-space:pre-wrap;word-wrap:break-word;font-size:10px}
a{color:#2244cc;text-decoration:none}
CSS

build() { # $1=out.pdf  $2=title  (reads concatenated md from stdin)
  local md="$TMP/in.md" html="$TMP/in.html"
  cat > "$md"
  pandoc "$md" -f gfm -s --metadata title="$2" -c report.css -o "$html"
  "$CHROME" --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
    --virtual-time-budget=4000 --run-all-compositor-stages-before-draw \
    --print-to-pdf="$1" "file://$html" 2>/dev/null
  echo "built $1 ($(du -h "$1" | cut -f1))"
}

# ---- 01_Report.pdf ----
{
  for f in 01_requirements 02_content_privacy 03_design 04_testing 05_ai_review 06_deployment 07_reflection 08_checkpoints; do
    cat "$ROOT/docs/$f.md"; printf '\n\n'
  done
  echo "# Appendix A — diagram sources"
  for d in "$ROOT"/docs/diagrams/*.mmd; do
    echo "## $(basename "$d")"; echo '```'; cat "$d"; echo '```'; printf '\n'
  done
} | build "$OUT/01_Report.pdf" "TSIS #01 — Report — Abubakir Yntykbayev (20B030905)"

# ---- 03_AI_Evidence.pdf ----
{
  for f in exchange-01 exchange-02 exchange-03 exchange-04 exchange-05 exchange-06; do
    cat "$ROOT/ai/$f.md"; printf '\n\n'
  done
  cat "$ROOT/docs/05_ai_review.md"
} | build "$OUT/03_AI_Evidence.pdf" "TSIS #01 — AI Evidence — Abubakir Yntykbayev (20B030905)"

rm -rf "$TMP"
