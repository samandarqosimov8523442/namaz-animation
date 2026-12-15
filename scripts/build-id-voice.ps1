param(
  [Parameter(Mandatory=$true)][string]$Topic,
  [string]$Prefix = '',
  [string]$Ref = '',
  [string]$Music = ''
)
$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$ff = 'C:\Users\UZLIDER\.config\opencode\video-studio\node_modules\ffmpeg-static\ffmpeg.exe'
$dir = "out\$Topic-id"
if (-not $Prefix) { $Prefix = $Topic.ToUpper() + '_RU' }
if (-not $Ref) { $Ref = "src\$Topic" + "RuTiming.ts" }
if (-not $Music) { $Music = "out\$Topic-ru\music.wav" }
$Cap = $Topic.Substring(0,1).ToUpper() + $Topic.Substring(1)

Get-ChildItem "$dir\voice-*.mp3" -ErrorAction SilentlyContinue | Sort-Object Name | ForEach-Object {
  $n = $_.BaseName -replace 'voice-',''
  & $ff -y -hide_banner -loglevel error -i $_.FullName "$dir\voice-$n.wav"
}

& node scripts\fit-lang.mjs --topic $Topic --lang id --ref $Ref --prefix $Prefix
if ($LASTEXITCODE -ne 0) { Write-Output 'FIT FAILED'; exit 1 }

if ($Music -and (Test-Path $Music) -and -not (Test-Path "$dir\music.wav")) { Copy-Item $Music "$dir\music.wav" -Force }

& $ff -y -hide_banner -loglevel error -i "public\voice-id-$Topic-fit.mp3" -i "$dir\music.wav" -filter_complex "[1:a]volume=0.38[music];[0:a]highpass=f=75,acompressor=threshold=-18dB:ratio=2.5:attack=5:release=90,volume=1.15[voice];[voice][music]amix=inputs=2:normalize=0:duration=first[mixed];[mixed]loudnorm=I=-14:TP=-1.2:LRA=11,alimiter=limit=0.92[out]" -map "[out]" -c:a libmp3lame -b:a 192k -ar 44100 "public\voice-id-$Topic-mix.mp3"
if (Test-Path "public\voice-id-$Topic-mix.mp3") {
  Copy-Item "public\voice-id-$Topic-mix.mp3" "C:\Users\UZLIDER\Desktop\Islam Academy\$Cap-ID-ovoz.mp3" -Force
  Write-Output ("OK $Cap-ID-ovoz.mp3 " + (Get-Item "public\voice-id-$Topic-mix.mp3").Length)
} else { Write-Output 'MIX FAILED' }
