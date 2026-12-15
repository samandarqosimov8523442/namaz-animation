$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-names-lang.log'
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
  @{Comp = 'Names30En'; Out = 'out\names30-en-1080x1920.mp4'; Timing = 'src/names30Timing.ts'; Prefix = 'NM30'; Qa = 'names30-en'},
  @{Comp = 'Names60En'; Out = 'out\names60-en-1080x1920.mp4'; Timing = 'src/names60Timing.ts'; Prefix = 'NM60'; Qa = 'names60-en'},
  @{Comp = 'Names90En'; Out = 'out\names90-en-1080x1920.mp4'; Timing = 'src/names90Timing.ts'; Prefix = 'NM90'; Qa = 'names90-en'},
  @{Comp = 'Names30Hi'; Out = 'out\names30-hi-1080x1920.mp4'; Timing = 'src/names30Timing.ts'; Prefix = 'NM30'; Qa = 'names30-hi'},
  @{Comp = 'Names60Hi'; Out = 'out\names60-hi-1080x1920.mp4'; Timing = 'src/names60Timing.ts'; Prefix = 'NM60'; Qa = 'names60-hi'},
  @{Comp = 'Names90Hi'; Out = 'out\names90-hi-1080x1920.mp4'; Timing = 'src/names90Timing.ts'; Prefix = 'NM90'; Qa = 'names90-hi'}
)

$Dur = 179.33

Add-Content -Path $log -Value "=== names EN/HI series start $(Get-Date -Format o) ==="

foreach ($j in $jobs) {
  $marker = "out\.lang-$($j.Comp).done"
  $dur = Get-Duration $j.Out
  $ok = (Test-Path $marker) -and (Test-Path $j.Out) -and ([math]::Abs($dur - $Dur) -lt 1)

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
      if ($code -eq 0 -and (Test-Path $j.Out) -and ([math]::Abs($dur - $Dur) -lt 1)) {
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

Add-Content -Path $log -Value "=== names EN/HI series done $(Get-Date -Format o) ==="
