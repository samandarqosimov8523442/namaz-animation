$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-phone.log'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'

Add-Content -Path $log -Value "=== phone cinematic start $(Get-Date -Format o) ==="

$done = $false
for ($attempt = 1; $attempt -le 3; $attempt++) {
  Add-Content -Path $log -Value "=== PhoneRu attempt $attempt $(Get-Date -Format o) ==="
  & $npx remotion render src/index.ts PhoneRu out\phone-ru-1080x1920.mp4 `
    --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k `
    --concurrency=4 `
    --browser-executable='C:\Program Files\Google\Chrome\Application\chrome.exe' `
    --chrome-mode=chrome-for-testing *>> $log
  $code = $LASTEXITCODE
  Add-Content -Path $log -Value "=== PhoneRu attempt $attempt exit $code ==="
  if ($code -eq 0 -and (Test-Path 'out\phone-ru-1080x1920.mp4') -and ((Get-Item 'out\phone-ru-1080x1920.mp4').Length -gt 3MB)) { $done = $true; break }
  Start-Sleep -Seconds 5
}

if (-not $done) {
  Add-Content -Path $log -Value '=== PhoneRu FAILED ==='
  exit 1
}

Add-Content -Path $log -Value "=== PhoneRu QA start $(Get-Date -Format o) ==="
& $node scripts/qa-video.mjs --video out\phone-ru-1080x1920.mp4 --timing src/phoneTiming.ts --prefix PH --out out/qa/phone-ru *>> $log
Add-Content -Path $log -Value "=== PhoneRu QA exit $LASTEXITCODE ==="
Add-Content -Path $log -Value "=== phone cinematic done $(Get-Date -Format o) ==="
