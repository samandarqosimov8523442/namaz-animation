$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$node = 'C:\Program Files\nodejs\node.exe'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$ffmpeg = 'C:\Users\UZLIDER\.config\opencode\video-studio\node_modules\ffmpeg-static\ffmpeg.exe'
$log = 'out\render-chain.log'

function Get-Duration([string]$file) {
  if (-not (Test-Path $file)) { return 0 }
  $out = (& $ffmpeg -hide_banner -i $file 2>&1 | Out-String)
  if ($out -match 'Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)') {
    return [double]$Matches[1] * 3600 + [double]$Matches[2] * 60 + [double]$Matches[3]
  }
  return 0
}

Add-Content -Path $log -Value "=== render chain start $(Get-Date -Format o) ==="

foreach ($Topic in @('shukr', 'tavba', 'duo', 'namoz')) {
  $Cap = $Topic.Substring(0, 1).ToUpper() + $Topic.Substring(1)
  foreach ($lc in @('ru', 'en', 'hi')) {
    $lcap = $lc.Substring(0, 1).ToUpper() + $lc.Substring(1)
    $Comp = "$Cap$lcap"
    $Out = "out\$Topic-$lc-1080x1920.mp4"
    $Timing = "src\$Topic$lcap" + "Timing.ts"
    $Prefix = "$($Topic.ToUpper())_$($lc.ToUpper())"
    $QaName = "$Topic-$lc"
    $t = Get-Content $Timing -Raw
    $Expected = [math]::Round([int]([regex]::Match($t, "_TOTAL = (\d+)").Groups[1].Value) / 30, 2)

    $marker = "out\.$Topic-$Comp.done"
    $dur = Get-Duration $Out
    $ok = (Test-Path $marker) -and (Test-Path $Out) -and ([math]::Abs($dur - $Expected) -lt 1)
    if ($ok) {
      Add-Content -Path $log -Value "=== $Comp already done, skipping ==="
      continue
    }
    Remove-Item $marker -ErrorAction SilentlyContinue
    Remove-Item $Out -ErrorAction SilentlyContinue
    $done = $false
    for ($attempt = 1; $attempt -le 4; $attempt++) {
      Add-Content -Path $log -Value "=== $Comp attempt $attempt $(Get-Date -Format o) ==="
      & $npx remotion render src/index.ts $Comp $Out `
        --codec=h264 --crf=17 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k `
        --concurrency=4 `
        --browser-executable=$chrome `
        --chrome-mode=chrome-for-testing *>> $log
      $code = $LASTEXITCODE
      $dur = Get-Duration $Out
      Add-Content -Path $log -Value "=== $Comp attempt $attempt exit $code, duration $([math]::Round($dur, 2))s ==="
      if ($code -eq 0 -and (Test-Path $Out) -and ([math]::Abs($dur - $Expected) -lt 1)) {
        Set-Content -Path $marker -Value (Get-Date -Format o)
        $done = $true
        break
      }
      Start-Sleep -Seconds 5
    }
    if (-not $done) {
      Add-Content -Path $log -Value "=== $Comp FAILED after all attempts ==="
      continue
    }
    $qa = "out/qa/$QaName/qa.json"
    if (-not ((Test-Path $qa) -and (Get-Item $qa).LastWriteTime -gt (Get-Item $Out).LastWriteTime)) {
      Add-Content -Path $log -Value "=== $Comp QA start $(Get-Date -Format o) ==="
      & $node scripts/qa-video.mjs --video $Out --timing $Timing --prefix $Prefix --out "out/qa/$QaName" *>> $log
      Add-Content -Path $log -Value "=== $Comp QA exit $LASTEXITCODE ==="
    }
  }
}

Add-Content -Path $log -Value "=== render chain done $(Get-Date -Format o) ==="
