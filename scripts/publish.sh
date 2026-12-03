#!/bin/sh
# Push all changes; GitHub Pages rebuilds https://rohanptk.github.io/banana-export/ from /docs within ~1 min.
cd "$(dirname "$0")/.." && git add -A && git commit -qm "${1:-Update plan}" && git push -q && echo "Published: https://rohanptk.github.io/banana-export/"
