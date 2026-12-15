$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$academy = 'C:\Users\UZLIDER\Desktop\Islam Academy'
$log = 'out\sync-academy.log'
$jobs = @(@{T = 'shukr'; N = 'Shukr'}, @{T = 'tavba'; N = 'Tavba'}, @{T = 'duo'; N = 'Duo'}, @{T = 'namoz'; N = 'Namoz'})

Add-Content $log "sync watcher start $(Get-Date -Format o)"
$start = Get-Date

# 1) render zanjiri tugashini kutish (maks 4 soat)
while (-not (Select-String -Path out\render-chain.log -Pattern 'render chain done' -Quiet -ErrorAction SilentlyContinue) -and ((Get-Date) - $start).TotalHours -lt 4) {
  Start-Sleep -Seconds 60
}
Add-Content $log "chain finished/waited $([math]::Round(((Get-Date) - $start).TotalMinutes, 1)) min"

# 2) telefon renderi tugashini kutish (fayl yozilib bo'lishi uchun, maks 90 daqiqa)
$pStart = Get-Date
while (-not (Select-String -Path out\render-phone-v2.log -Pattern 'PhoneRu v2 QA exit' -Quiet -ErrorAction SilentlyContinue) -and ((Get-Date) - $pStart).TotalMinutes -lt 90) {
  Start-Sleep -Seconds 60
}

# 3) natijalarni akademiya papkasiga ko'chirish
foreach ($j in $jobs) {
  foreach ($l in 'ru', 'en', 'hi') {
    $src = "out\$($j.T)-$l-1080x1920.mp4"
    $dst = "$academy\$($j.N)-$($l.ToUpper())-1080x1920.mp4"
    if (Test-Path $src) { Copy-Item $src $dst -Force; Add-Content $log "copied $dst" }
  }
}
if (Test-Path 'out\phone-ru-1080x1920.mp4') { Copy-Item 'out\phone-ru-1080x1920.mp4' "$academy\Telefon-RU-1080x1920.mp4" -Force; Add-Content $log 'copied Telefon RU' }
Add-Content $log "sync watcher done $(Get-Date -Format o)"
