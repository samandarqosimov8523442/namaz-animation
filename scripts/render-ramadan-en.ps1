# RamadanEn (16:9) bo'laklab render: 126 kadrlik chunklar, qayta ishga tushsa davom etadi.
# Ishlatish: powershell -NoProfile -ExecutionPolicy Bypass -File scripts\render-ramadan-en.ps1
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\render-ramadan-en.log'
$parts = 'out\ramadan-parts'
New-Item -ItemType Directory -Force $parts | Out-Null
$ff = 'C:\Users\UZLIDER\ffmpeg\ffmpeg-9.1-full_build\bin\ffmpeg.exe'
$total = 6968
$step = 126
foreach ($a in 0..([Math]::Floor(($total - 1) / $step))) {
  $start = $a * $step
  $end = [Math]::Min($start + $step - 1, $total - 1)
  $part = Join-Path $parts ('part-{0:D4}.mp4' -f $start)
  $wantFrames = $end - $start + 1
  if (Test-Path $part) {
    $gotFrames = 0
    try {
      $probe = & 'C:\Users\UZLIDER\ffmpeg\ffmpeg-9.1-full_build\bin\ffprobe.exe' -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $part
      $gotFrames = [int]($probe -as [string]).Trim()
    } catch { $gotFrames = 0 }
    if ($gotFrames -eq $wantFrames) { continue }
    "chunk $start eski/nomukammal ($gotFrames/$wantFrames) - qayta render" | Out-File -Append -Encoding utf8 $log
    Remove-Item $part -Force -ErrorAction SilentlyContinue
  }
  $freeMB = [Math]::Round((Get-PSDrive C).Free / 1MB)
  if ($freeMB -lt 800) { "DISK LOW ($freeMB MB) - to'xtadi" | Out-File -Append -Encoding utf8 $log; break }
  "=== chunk $start-$end $(Get-Date -Format o) ===" | Out-File -Append -Encoding utf8 $log
  npx.cmd remotion render RamadanEn $part --frames="$start-$end" --muted --image-format=jpeg --jpeg-quality=95 --concurrency=4 --codec=h264 *>> $log
  if (-not (Test-Path $part)) { "FAILED chunk $start-$end" | Out-File -Append -Encoding utf8 $log; break }
}
$list = Join-Path $parts 'list.txt'
Get-ChildItem $parts -Filter 'part-*.mp4' | Sort-Object Name | ForEach-Object { "file '$($_.FullName.Replace('\', '/'))'" } | Set-Content -Encoding ascii $list
& $ff -y -hide_banner -loglevel error -f concat -safe 0 -i $list -i 'public\voice-en-ramadan.mp3' -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest 'out\ramadan-en-1920x1080.mp4'
"DONE $(Get-Date -Format o)" | Out-File -Append -Encoding utf8 $log
