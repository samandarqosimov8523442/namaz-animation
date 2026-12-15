$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-sabr-ru-v2.log'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$academy = 'C:\Users\UZLIDER\Desktop\Islam Academy'
Remove-Item out\sabr-ru-v2.mp4 -Force -ErrorAction SilentlyContinue
Add-Content $log "=== Sabr RU V2 (bright fix) start $(Get-Date -Format o) ==="
& $npx remotion render src/index.ts SabrRuV2 out\sabr-ru-v2.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --concurrency=4 --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> $log
Add-Content $log "--- render exit $LASTEXITCODE ---"
if (Test-Path out\sabr-ru-v2.mp4) {
  & $node scripts\qa-video.mjs --video out\sabr-ru-v2.mp4 --timing src\sabrRuTiming.ts --prefix SABR_RU --out out\qa\sabr-ru-v2 *>> $log
  Add-Content $log "--- QA exit $LASTEXITCODE ---"
  if ($LASTEXITCODE -eq 0) { Copy-Item out\sabr-ru-v2.mp4 "$academy\Sabr-RU-V2-1080x1920.mp4" -Force; Add-Content $log '--- copied to academy ---' }
}
Add-Content $log "=== Sabr done $(Get-Date -Format o) ==="
