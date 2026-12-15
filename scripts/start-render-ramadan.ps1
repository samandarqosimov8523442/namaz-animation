# Render faqat bitta nusxada ishlashi uchun qo'shish: scripts\start-render-ramadan.ps1
# Ishlatish: powershell -NoProfile -ExecutionPolicy Bypass -File scripts\start-render-ramadan.ps1
$pat = 'remot' + 'ion-cli'
$me = $PID
$procs = Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object {
  $_.ProcessId -ne $me -and $_.CommandLine -and $_.CommandLine -match $pat
}
if ($procs) {
  'ALREADY RUNNING: ' + (($procs | ForEach-Object { "$($_.Name)#$($_.ProcessId)" }) -join ', ')
  exit 0
}
$child = Start-Process -FilePath 'powershell' -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'C:\Users\UZLIDER\.config\opencode\namaz-animation\scripts\render-ramadan-en.ps1' -WindowStyle Hidden -PassThru
$child.Id | Set-Content -Path 'C:\Users\UZLIDER\.config\opencode\namaz-animation\out\render-ramadan-en.pid' -Encoding ascii
'STARTED pid=' + $child.Id
