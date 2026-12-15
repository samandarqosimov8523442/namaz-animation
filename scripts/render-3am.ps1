$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-3am.log'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$academy = 'C:\Users\UZLIDER\Desktop\Islam Academy'

# Faqat 2 video: ingliz va rus. Hind/indonez — faqat ovoz (pastda).
$jobs = @(
  @{C='EmptyEn'; O='out\empty-en-1080x1920.mp4'; T='src\emptyEnTiming.ts'; P='EMPTY_EN'; Q='empty-en'; A='3AM-EP01-EN-1080x1920.mp4'},
  @{C='EmptyRu'; O='out\empty-ru-1080x1920.mp4'; T='src\emptyRuTiming.ts'; P='EMPTY_RU'; Q='empty-ru'; A='3AM-EP01-RU-1080x1920.mp4'}
)

Add-Content $log "=== 3AM EP01 (EN+RU) render start $(Get-Date -Format o) ==="
foreach ($j in $jobs) {
  Remove-Item $j.O -Force -ErrorAction SilentlyContinue
  Add-Content $log "--- $($j.C) start $(Get-Date -Format o) ---"
  & $npx remotion render src/index.ts $j.C $j.O --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k --concurrency=4 --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> $log
  Add-Content $log "--- $($j.C) render exit $LASTEXITCODE ---"
  if (Test-Path $j.O) {
    & $node scripts\qa-video.mjs --video $j.O --timing $j.T --prefix $j.P --out "out\qa\$($j.Q)" *>> $log
    $qa = $LASTEXITCODE
    Add-Content $log "--- $($j.C) QA exit $qa ---"
    if ($qa -eq 0) {
      Copy-Item $j.O "$academy\$($j.A)" -Force
      Add-Content $log "--- $($j.C) copied to academy ---"
    }
  } else {
    Add-Content $log "--- $($j.C) RENDER FAILED (no file) ---"
  }
}

# Hind va indonez: faqat ovoz
foreach ($v in @(@{S='public\voice-hi-empty-mix.mp3'; A='3AM-EP01-HI-ovoz.mp3'}, @{S='public\voice-id-empty-mix.mp3'; A='3AM-EP01-ID-ovoz.mp3'})) {
  if (Test-Path $v.S) { Copy-Item $v.S "$academy\$($v.A)" -Force; Add-Content $log "--- voice copied: $($v.A) ---" }
}
Add-Content $log "=== 3AM EP01 done $(Get-Date -Format o) ==="
