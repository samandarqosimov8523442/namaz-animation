$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-names90.log'
$target = 'out\names90-ru-1080x1920.mp4'
$maxAttempts = 6

for ($attempt = 1; $attempt -le $maxAttempts; $attempt++) {
  Add-Content -Path $log -Value "=== attempt $attempt $(Get-Date -Format o) ==="
  & 'C:\Program Files\nodejs\npx.cmd' remotion render src/index.ts Names90Ru $target `
    --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k `
    --concurrency=4 `
    --browser-executable='C:\Program Files\Google\Chrome\Application\chrome.exe' `
    --chrome-mode=chrome-for-testing *>> $log
  $code = $LASTEXITCODE
  Add-Content -Path $log -Value "=== attempt $attempt exit $code ==="
  if ($code -eq 0 -and (Test-Path $target) -and ((Get-Item $target).Length -gt 10MB)) {
    Add-Content -Path $log -Value "=== done $(Get-Date -Format o) ==="
    exit 0
  }
  Start-Sleep -Seconds 5
}
Add-Content -Path $log -Value '=== failed after all attempts ==='
exit 1
