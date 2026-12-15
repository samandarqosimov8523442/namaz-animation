$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-phone-v2.log'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$ffmpeg = 'C:\Users\UZLIDER\.config\opencode\video-studio\node_modules\ffmpeg-static\ffmpeg.exe'
$Out = 'out\phone-ru-1080x1920.mp4'

function Get-Duration([string]$file) {
  if (-not (Test-Path $file)) { return 0 }
  $o = (& $ffmpeg -hide_banner -i $file 2>&1 | Out-String)
  if ($o -match 'Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)') { return [double]$Matches[1] * 3600 + [double]$Matches[2] * 60 + [double]$Matches[3] }
  return 0
}

$t = Get-Content 'src\phoneTiming.ts' -Raw
$Dur = [math]::Round([int]([regex]::Match($t, 'PH_TOTAL = (\d+)').Groups[1].Value) / 30, 2)
Add-Content -Path $log -Value "=== PhoneRu v2 start $(Get-Date -Format o) (target $Dur s) ==="

Remove-Item $Out -Force -ErrorAction SilentlyContinue
$done = $false
for ($attempt = 1; $attempt -le 4; $attempt++) {
  Add-Content -Path $log -Value "=== PhoneRu v2 attempt $attempt ==="
  & $npx remotion render src/index.ts PhoneRu $Out `
    --codec=h264 --crf=20 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k `
    --concurrency=4 --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> $log
  $code = $LASTEXITCODE
  $dur = Get-Duration $Out
  Add-Content -Path $log -Value "=== PhoneRu v2 attempt $attempt exit $code, duration $([math]::Round($dur, 2))s ==="
  if ($code -eq 0 -and (Test-Path $Out) -and ([math]::Abs($dur - $Dur) -lt 1)) { $done = $true; break }
  Start-Sleep -Seconds 5
}

if ($done) {
  Add-Content -Path $log -Value "=== PhoneRu v2 QA start ==="
  & $node scripts/qa-video.mjs --video $Out --timing src/phoneTiming.ts --prefix PH --out out/qa/phone-ru-v2 *>> $log
  Add-Content -Path $log -Value "=== PhoneRu v2 QA exit $LASTEXITCODE ==="
} else {
  Add-Content -Path $log -Value "=== PhoneRu v2 FAILED ==="
}
