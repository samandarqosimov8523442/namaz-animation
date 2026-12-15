$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-sabr.log'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$ffmpeg = 'C:\Users\UZLIDER\.config\opencode\video-studio\node_modules\ffmpeg-static\ffmpeg.exe'

function Get-Duration([string]$file) {
  if (-not (Test-Path $file)) { return 0 }
  $out = (& $ffmpeg -hide_banner -i $file 2>&1 | Out-String)
  if ($out -match 'Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)') {
    return [double]$Matches[1] * 3600 + [double]$Matches[2] * 60 + [double]$Matches[3]
  }
  return 0
}

$jobs = @(
  @{Comp = 'SabrRu'; Out = 'out\sabr-ru-1080x1920.mp4'; Timing = 'src/sabrRuTiming.ts'; Prefix = 'SABR_RU'; Qa = 'sabr-ru'; Dur = 29.7},
  @{Comp = 'SabrEn'; Out = 'out\sabr-en-1080x1920.mp4'; Timing = 'src/sabrEnTiming.ts'; Prefix = 'SABR_EN'; Qa = 'sabr-en'; Dur = 32.6},
  @{Comp = 'SabrHi'; Out = 'out\sabr-hi-1080x1920.mp4'; Timing = 'src/sabrHiTiming.ts'; Prefix = 'SABR_HI'; Qa = 'sabr-hi'; Dur = 30.73}
)

Add-Content -Path $log -Value "=== sabr series start $(Get-Date -Format o) ==="

# names HI renderlari tugashini kutish (maks 90 daqiqa), keyin Sabr renderlari
$waitStart = Get-Date
while (-not (Test-Path 'out\.lang-Names90Hi.done') -and ((Get-Date) - $waitStart).TotalMinutes -lt 90) {
  Start-Sleep -Seconds 60
}
Add-Content -Path $log -Value "=== names queue wait finished after $([math]::Round(((Get-Date) - $waitStart).TotalMinutes, 1)) min ==="

foreach ($j in $jobs) {
  $marker = "out\.sabr-$($j.Comp).done"
  $dur = Get-Duration $j.Out
  $ok = (Test-Path $marker) -and (Test-Path $j.Out) -and ([math]::Abs($dur - $j.Dur) -lt 1)

  if ($ok) {
    Add-Content -Path $log -Value "=== $($j.Comp) already done ($([math]::Round($dur, 2))s), skipping render ==="
  } else {
    Remove-Item $marker -ErrorAction SilentlyContinue
    Remove-Item $j.Out -ErrorAction SilentlyContinue
    $done = $false
    for ($attempt = 1; $attempt -le 4; $attempt++) {
      Add-Content -Path $log -Value "=== $($j.Comp) attempt $attempt $(Get-Date -Format o) ==="
      & $npx remotion render src/index.ts $j.Comp $j.Out `
        --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k `
        --concurrency=4 `
        --browser-executable=$chrome `
        --chrome-mode=chrome-for-testing *>> $log
      $code = $LASTEXITCODE
      $dur = Get-Duration $j.Out
      Add-Content -Path $log -Value "=== $($j.Comp) attempt $attempt exit $code, duration $([math]::Round($dur, 2))s ==="
      if ($code -eq 0 -and (Test-Path $j.Out) -and ([math]::Abs($dur - $j.Dur) -lt 1)) {
        Set-Content -Path $marker -Value (Get-Date -Format o)
        $done = $true
        break
      }
      Start-Sleep -Seconds 5
    }
    if (-not $done) {
      Add-Content -Path $log -Value "=== $($j.Comp) FAILED after all attempts ==="
      continue
    }
  }

  $qa = "out/qa/$($j.Qa)/qa.json"
  $needQa = $true
  if ((Test-Path $qa) -and (Get-Item $qa).LastWriteTime -gt (Get-Item $j.Out).LastWriteTime) { $needQa = $false }
  if ($needQa) {
    Add-Content -Path $log -Value "=== $($j.Comp) QA start $(Get-Date -Format o) ==="
    & $node scripts/qa-video.mjs --video $j.Out --timing $j.Timing --prefix $j.Prefix --out "out/qa/$($j.Qa)" *>> $log
    Add-Content -Path $log -Value "=== $($j.Comp) QA exit $LASTEXITCODE ==="
  } else {
    Add-Content -Path $log -Value "=== $($j.Comp) QA already fresh ==="
  }
}

Add-Content -Path $log -Value "=== sabr series done $(Get-Date -Format o) ==="
