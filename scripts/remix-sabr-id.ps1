$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$ff = 'C:\Users\UZLIDER\.config\opencode\video-studio\node_modules\ffmpeg-static\ffmpeg.exe'
& $ff -y -hide_banner -loglevel error -i public\voice-id-sabr-fit.mp3 -i out\sabr-ru\music.wav -filter_complex "[1:a]volume=0.38[music];[0:a]highpass=f=75,acompressor=threshold=-18dB:ratio=2.5:attack=5:release=90,volume=1.15[voice];[voice][music]amix=inputs=2:normalize=0:duration=first[mixed];[mixed]loudnorm=I=-14:TP=-1.2:LRA=11,alimiter=limit=0.92[out]" -map "[out]" -c:a libmp3lame -b:a 192k -ar 44100 public\voice-id-sabr-mix.mp3
Copy-Item public\voice-id-sabr-mix.mp3 'C:\Users\UZLIDER\Desktop\Islam Academy\Sabr-ID-ovoz.mp3' -Force
$d=(& $ff -hide_banner -i public\voice-id-sabr-mix.mp3 2>&1 | Select-String 'Duration').ToString()
'Sabr mix: ' + $(if($d -match 'Duration: (\S+),'){$Matches[1]}else{'?'}) + ' size=' + (Get-Item public\voice-id-sabr-mix.mp3).Length
