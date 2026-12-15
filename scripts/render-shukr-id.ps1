$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\shukr-id-render.log'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
Remove-Item 'out\shukr-id-1080x1920.mp4' -Force -ErrorAction SilentlyContinue
Add-Content $log "=== Shukr ID (V2) start $(Get-Date -Format o) ==="
& $npx remotion render src/index.ts ShukrIdV2 out\shukr-id-1080x1920.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --concurrency=4 --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> $log
Add-Content $log "=== render exit $LASTEXITCODE ==="
& $node scripts\qa-video.mjs --video out\shukr-id-1080x1920.mp4 --timing src\shukrRuTiming.ts --prefix SHUKR_RU --out out\qa\shukr-id-v2 *>> $log
Add-Content $log "=== QA exit $LASTEXITCODE ==="
$academy = 'C:\Users\UZLIDER\Desktop\Islam Academy'
if (Test-Path 'out\shukr-id-1080x1920.mp4') { Copy-Item 'out\shukr-id-1080x1920.mp4' "$academy\Shukr-ID-1080x1920.mp4" -Force; Add-Content $log 'copied video to academy' }
if (Test-Path 'public\voice-id-shukr-mix.mp3') { Copy-Item 'public\voice-id-shukr-mix.mp3' "$academy\Shukr-ID-ovoz.mp3" -Force; Add-Content $log 'copied voice to academy' }
Add-Content $log "=== Shukr ID done $(Get-Date -Format o) ==="
