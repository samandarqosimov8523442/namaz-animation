# Ramadan EN dub (1440p) -> ixcham 1080p yuklash versiyasi. Detached ishga tushiriladi.
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$ff = 'C:\Users\UZLIDER\ffmpeg\ffmpeg-9.1-full_build\bin\ffmpeg.exe'
$out = 'out\ramadan-en-1920x1080-speko.mp4'
& $ff -y -hide_banner -loglevel error -i 'out\ramadan-en-dub-speko.mp4' -vf 'scale=1920:1080:flags=lanczos' -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -profile:v high -level 4.1 -c:a copy -movflags +faststart $out
if (Test-Path $out) {
  $o = Get-Item $out
  "DONE $(Get-Date -Format o) size_MB=$([math]::Round($o.Length / 1MB, 1))" | Out-File -Append -Encoding utf8 'out\encode-ramadan-1080p.log'
} else {
  "FAILED $(Get-Date -Format o)" | Out-File -Append -Encoding utf8 'out\encode-ramadan-1080p.log'
}
