$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$ff = 'C:\Users\UZLIDER\.config\opencode\video-studio\node_modules\ffmpeg-static\ffmpeg.exe'
# mp3 -> wav
Get-ChildItem out\shukr-id\voice-*.mp3 -ErrorAction SilentlyContinue | Sort-Object Name | ForEach-Object {
  $n = $_.BaseName -replace 'voice-',''
  & $ff -y -hide_banner -loglevel error -i $_.FullName "out\shukr-id\voice-$n.wav"
}
Get-ChildItem out\shukr-id\voice-*.wav | Sort-Object Name | ForEach-Object { $_.Name + ' ' + $_.Length }
# RU taymlayniga sig'dirish
& node scripts\fit-lang.mjs --topic shukr --lang id --ref src\shukrRuTiming.ts --prefix SHUKR_RU
# musiqa (RU bilan bir xil davomiylik)
if (Test-Path 'out\shukr-ru\music.wav') { Copy-Item 'out\shukr-ru\music.wav' 'out\shukr-id\music.wav' -Force }
# yakuniy mix
& $ff -y -hide_banner -loglevel error -i public\voice-id-shukr-fit.mp3 -i out\shukr-id\music.wav -filter_complex "[1:a]volume=0.38[music];[0:a]highpass=f=75,acompressor=threshold=-18dB:ratio=2.5:attack=5:release=90,volume=1.15[voice];[voice][music]amix=inputs=2:normalize=0:duration=first[mixed];[mixed]loudnorm=I=-14:TP=-1.2:LRA=11,alimiter=limit=0.92[out]" -map "[out]" -c:a libmp3lame -b:a 192k -ar 44100 public\voice-id-shukr-mix.mp3
if (Test-Path 'public\voice-id-shukr-mix.mp3') { 'MIX OK ' + (Get-Item 'public\voice-id-shukr-mix.mp3').Length }
