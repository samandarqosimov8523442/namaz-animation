param(
  [Parameter(Mandatory = $true)][string]$Topic,
  [string]$Langs = 'ru,en,hi',
  [string]$WaitMarker = ''
)
$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = "out\render-$Topic.log"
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

$Cap = $Topic.Substring(0, 1).ToUpper() + $Topic.Substring(1)
$jobs = @()
foreach ($l in ($Langs -split ',')) {
  $lc = $l.Trim().ToLower()
  $lu = $lc.ToUpper()
  $lcap = $lc.Substring(0, 1).ToUpper() + $lc.Substring(1)
  $timingFile = "src\$Topic$lcap" + "Timing.ts"
  if (-not (Test-Path $timingFile)) { continue }
  $t = Get-Content $timingFile -Raw
  $total = [int]([regex]::Match($t, "_TOTAL = (\d+)").Groups[1].Value)
  $jobs += @{Comp = "$Cap$lcap"; Out = "out\$Topic-$lc-1080x1920.mp4"; Timing = $timingFile; Prefix = "$($Topic.ToUpper())_$lu"; Qa = "$Topic-$lc"; Dur = [math]::Round($total / 30, 2)}
}
if (-not $jobs.Count) { Add-Content -Path $log -Value "=== ${Topic}: joblar topilmadi ==="; exit 1 }

Add-Content -Path $log -Value "=== $Topic series start $(Get-Date -Format o) ==="

if ($WaitMarker) {
  $waitStart = Get-Date
  while (-not (Test-Path $WaitMarker) -and ((Get-Date) - $waitStart).TotalMinutes -lt 150) {
    Start-Sleep -Seconds 60
  }
  Add-Content -Path $log -Value "=== wait for $WaitMarker finished after $([math]::Round(((Get-Date) - $waitStart).TotalMinutes, 1)) min ==="
}

foreach ($j in $jobs) {
  $marker = "out\.$Topic-$($j.Comp).done"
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

Add-Content -Path $log -Value "=== $Topic series done $(Get-Date -Format o) ==="
