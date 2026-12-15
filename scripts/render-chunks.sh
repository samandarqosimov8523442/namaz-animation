#!/bin/bash
cd /home/claude/namaz
R=("0-899" "900-1799" "1800-2602")
for i in 0 1 2; do
  f=out/chunks/part$i.mp4
  [ -s "$f" ] && continue
  npx remotion render src/index.ts Main "$f.tmp.mp4" --frames=${R[$i]} --scale=0.6666666666666666 --concurrency=1 --browser-executable=/tmp/chromium --chrome-mode=headless-shell --gl=swangle > out/chunk$i.log 2>&1 && mv "$f.tmp.mp4" "$f"
done
echo ALLDONE > out/chunks/done.txt
