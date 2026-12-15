# 15 ta mavzu videosini tuzatilgan dizayn bilan qayta render qiladi (Desktop'dagi eski nusxalarga tegmaydi).
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$state = 'out\.fix-2026-12-10'
New-Item -ItemType Directory -Force $state | Out-Null
foreach ($t in 'sabr', 'shukr', 'tavba', 'duo', 'namoz') {
  if (Test-Path "$state\$t.ok") { continue }
  if (-not (Test-Path "$state\$t.started")) {
    Remove-Item "out\.$t-*.done" -Force -ErrorAction SilentlyContinue
    Set-Content "$state\$t.started" (Get-Date -Format o)
  }
  & powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts\render-topic.ps1 -Topic $t
  if ((Get-ChildItem "out\.$t-*.done" -ErrorAction SilentlyContinue).Count -eq 3) { Set-Content "$state\$t.ok" (Get-Date -Format o) }
}
Set-Content "$state\ALL.finished" (Get-Date -Format o)