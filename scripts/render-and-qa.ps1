param(
  [Parameter(Mandatory = $true)][string]$Composition,
  [Parameter(Mandatory = $true)][string]$Output,
  [Parameter(Mandatory = $true)][string]$Timing,
  [Parameter(Mandatory = $true)][string]$Prefix,
  [Parameter(Mandatory = $true)][string]$QaName,
  [int]$MaxAttempts = 6
)

$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = "out\render-$QaName.log"
$target = $Output
$done = $false

for ($attempt = 1; $attempt -le $MaxAttempts; $attempt++) {
  Add-Content -Path $log -Value "=== attempt $attempt $(Get-Date -Format o) ==="
  & 'C:\Program Files\nodejs\npx.cmd' remotion render src/index.ts $Composition $target `
    --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k `
    --concurrency=4 `
    --browser-executable='C:\Program Files\Google\Chrome\Application\chrome.exe' `
    --chrome-mode=chrome-for-testing *>> $log
  $code = $LASTEXITCODE
  Add-Content -Path $log -Value "=== attempt $attempt exit $code ==="
  if ($code -eq 0 -and (Test-Path $target) -and ((Get-Item $target).Length -gt 10MB)) { $done = $true; break }
  Start-Sleep -Seconds 5
}

if (-not $done) {
  Add-Content -Path $log -Value '=== render failed after all attempts ==='
  exit 1
}

Add-Content -Path $log -Value "=== render done, QA $(Get-Date -Format o) ==="
& 'C:\Program Files\nodejs\node.exe' scripts/qa-video.mjs --video $target --timing $Timing --prefix $Prefix --out "out/qa/$QaName" *>> $log
$qa = $LASTEXITCODE
Add-Content -Path $log -Value "=== QA exit $qa ==="
exit $qa
