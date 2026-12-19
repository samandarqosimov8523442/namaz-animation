# Qibla EN Chatterbox TTS: bir nusxa ishlashini kafolatlab, uzilgan bo'lsa qayta boshlaydi.
# Server restartlarida jarayon o'lsa ham, qayta chaqirilganda oxirgi satrdan davom etadi.
$ErrorActionPreference = 'SilentlyContinue'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
New-Item -ItemType Directory -Force -Path 'out\qibla-en-voice' | Out-Null

$alive = $false
$running = Get-CimInstance Win32_Process -Filter "Name='python.exe'" | Where-Object { $_.CommandLine -match 'local-tts-batch\.py' -and $_.CommandLine -match 'qibla-en' }
if ($running) { $alive = $true; $rp = ($running | Select-Object -First 1).ProcessId }
if (-not $alive -and (Test-Path 'out\qibla-en-tts.pid')) {
  $old = [int](Get-Content 'out\qibla-en-tts.pid')
  if (Get-Process -Id $old) { $alive = $true; $rp = $old }
}
if ($alive) { Write-Output "ALIVE pid=$rp"; exit 0 }

$done = (Get-ChildItem 'out\qibla-en-voice' -Filter 'voice-*.wav' | Measure-Object).Count
if ($done -ge 35) { Write-Output "DONE ($done/35)"; exit 0 }

$env:HF_HUB_DISABLE_SYMLINKS_WARNING = '1'
$py = 'C:\Users\UZLIDER\.local\tts-venv\Scripts\python.exe'
$cmd = '/c ""' + $py + '" scripts\local-tts-batch.py --lang en --json voice/qibla-en.json --clips out/qibla-en-voice --ref out/clone-ref.wav >> out\qibla-en-tts.log 2>> out\qibla-en-tts.err.log"'
$p = Start-Process -FilePath 'cmd.exe' -ArgumentList $cmd -WorkingDirectory $root -WindowStyle Hidden -PassThru
$p.Id | Set-Content 'out\qibla-en-tts.pid'
Add-Content 'out\qibla-en-tts.log' ("--- qayta boshlandi {0} (done={1}, pid={2}) ---" -f (Get-Date -Format 'HH:mm:ss'), $done, $p.Id)
Write-Output ("STARTED pid=" + $p.Id + " done=" + $done)
