$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-names30-60-long.log'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'

$jobs = @(
  @{Comp = 'Names30Ru'; Out = 'out\names30-ru-1080x1920.mp4'; Timing = 'src/names30Timing.ts'; Prefix = 'NM30'; Qa = 'names30'},
  @{Comp = 'Names60Ru'; Out = 'out\names60-ru-1080x1920.mp4'; Timing = 'src/names60Timing.ts'; Prefix = 'NM60'; Qa = 'names60'}
)

Add-Content -Path $log -Value "=== names30/60 long (>3min) start $(Get-Date -Format o) ==="

foreach ($j in $jobs) {
  $done = $false
  for ($attempt = 1; $attempt -le 3; $attempt++) {
    Add-Content -Path $log -Value "=== $($j.Comp) attempt $attempt $(Get-Date -Format o) ==="
    & $npx remotion render src/index.ts $j.Comp $j.Out `
      --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k `
      --concurrency=4 `
      --browser-executable='C:\Program Files\Google\Chrome\Application\chrome.exe' `
      --chrome-mode=chrome-for-testing *>> $log
    $code = $LASTEXITCODE
    Add-Content -Path $log -Value "=== $($j.Comp) attempt $attempt exit $code ==="
    if ($code -eq 0 -and (Test-Path $j.Out) -and ((Get-Item $j.Out).Length -gt 10MB)) { $done = $true; break }
    Start-Sleep -Seconds 5
  }
  if (-not $done) { Add-Content -Path $log -Value "=== $($j.Comp) FAILED ==="; continue }

  Add-Content -Path $log -Value "=== $($j.Comp) QA start $(Get-Date -Format o) ==="
  & $node scripts/qa-video.mjs --video $j.Out --timing $j.Timing --prefix $j.Prefix --out "out/qa/$($j.Qa)" *>> $log
  Add-Content -Path $log -Value "=== $($j.Comp) QA exit $LASTEXITCODE ==="
}

Add-Content -Path $log -Value "=== names30/60 long done $(Get-Date -Format o) ==="
