#!/bin/bash
# Final renders → PNG masters in tools/render/out (gitignored), web copies made by export.py
set -e
PY=/tmp/claude-0/s/505489484727/scratchpad/bvenv/bin/python; D=$(dirname "$0"); O=$D/out; mkdir -p $O
r(){ $PY $D/$1.py -- $2 $3 $O/$4.png $5 2>&1 | grep -E "Saved|Error|Traceback" || true; }
r cosmetics_hero 1920 1080 cos-hero hero
r spa 1920 1080 spa-hero hero
r restaurant 1920 1080 res-hero hero
r cosmetics_hero 1440 1080 cos-serum detail
r cosmetics_hero 1440 1080 cos-cream cream
r cosmetics_hero 1440 1080 cos-mist mist
r spa 1440 1080 spa-stones stones
r restaurant 1440 1080 res-bowl bowl
echo BATCH DONE
