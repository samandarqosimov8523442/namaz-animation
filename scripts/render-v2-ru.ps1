$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-v2-ru.log'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$academy = 'C:\Users\UZLIDER\Desktop\Islam Academy'

$jobs = @(
  @{C='ShukrRuV2'; O='out\shukr-ru-v2.mp4'; T='src\shukrRuTiming.ts'; P='SHUKR_RU'; Q='shukr-ru-v2'; A='Shukr-RU-V2-1080x1920.mp4'},
  @{C='TavbaRuV2'; O='out\tavba-ru-v2.mp4'; T='src\tavbaRuTiming.ts'; P='TAVBA_RU'; Q='tavba-ru-v2'; A='Tavba-RU-V2-1080x1920.mp4'},
  @{C='DuoRuV2';   O='out\duo-ru-v2.mp4';   T='src\duoRuTiming.ts';   P='DUO_RU';   Q='duo-ru-v2';   A='Duo-RU-V2-1080x1920.mp4'},
  @{C='SabrRuV2';  O='out\sabr-ru-v2.mp4';  T='src\sabrRuTiming.ts';  P='SABR_RU';  Q='sabr-ru-v2';  A='Sabr-RU-V2-1080x1920.mp4'}
)

Add-Content $log "=== V2 RU render start $(Get-Date -Format o) ==="
foreach ($j in $jobs) {
  Remove-Item $j.O -Force -ErrorAction SilentlyContinue
  Add-Content $log "--- $($j.C) start $(Get-Date -Format o) ---"
  & $npx remotion render src/index.ts $j.C $j.O --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --concurrency=4 --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> $log
  Add-Content $log "--- $($j.C) render exit $LASTEXITCODE ---"
  if (Test-Path $j.O) {
    & $node scripts\qa-video.mjs --video $j.O --timing $j.T --prefix $j.P --out "out\qa\$($j.Q)" *>> $log
    Add-Content $log "--- $($j.C) QA exit $LASTEXITCODE ---"
    Copy-Item $j.O "$academy\$($j.A)" -Force
    Add-Content $log "--- $($j.C) copied to academy ---"
  } else {
    Add-Content $log "--- $($j.C) RENDER FAILED (no file) ---"
  }
}
Add-Content $log "=== V2 RU render done $(Get-Date -Format o) ==="
