#!/bin/sh
# لقطة سريعة: sh shot.sh الاسم "الاستعلام" [عرض ارتفاع]   (يحتاج خادمًا على 8799)
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --use-angle=d3d11 --ignore-gpu-blocklist --hide-scrollbars --user-data-dir="$(cygpath -m "$TEMP/scn/p3d")" --window-size=${3:-1280},${4:-720} --virtual-time-budget=6000 --screenshot="$(cygpath -m "$TEMP/scn/$1.png")" "http://localhost:8799/tools/test3d.html?$2" 2>&1 | grep -iE 'error|uncaught' | head -5
