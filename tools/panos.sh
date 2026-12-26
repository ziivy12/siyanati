#!/bin/sh
# يصيّر خلفيات 360° (dusk, night, dawn, day) إلى img/
cd "$(dirname "$0")"; W=${1:-4096}; H=$((W*5/32)); T="$(mktemp -d)"; D="$(pwd -W | sed 's/ /%20/g')"; i=0
for n in dusk night dawn day; do
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --use-angle=d3d11 --ignore-gpu-blocklist --hide-scrollbars --user-data-dir="$(cygpath -m "$T/prof")" --window-size=$W,$((H+200)) --screenshot="$(cygpath -m "$T/$n.png")" "file:///$D/pano.html?p=$i&w=$W&h=$H" 2>/dev/null
ffmpeg -y -v error -i "$T/$n.png" -vf "crop=$W:$H:0:0" -c:v libwebp -quality 80 "../img/pano-$n.webp"; ffmpeg -y -v error -i "$T/$n.png" -vf "crop=$W:$H:0:0,scale=2048:-1" -c:v libwebp -quality 78 "../img/pano-$n-s.webp"; i=$((i+1))
done; ls -la ../img
