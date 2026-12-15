$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$academy = 'C:\Users\UZLIDER\Desktop\Islam Academy'
$log = 'out\en-watch.log'
$jobs = @(@{T = 'shukr'; C = 'ShukrEn'; N = 'Shukr'}, @{T = 'tavba'; C = 'TavbaEn'; N = 'Tavba'}, @{T = 'duo'; C = 'DuoEn'; N = 'Duo'}, @{T = 'namoz'; C = 'NamozEn'; N = 'Namoz'})

Add-Content $log "en watcher start $(Get-Date -Format o)"
foreach ($j in $jobs) {
  $deadline = (Get-Date).AddHours(4)
  while (-not (Test-Path "out\.$($j.T)-$($j.C).done") -and (Get-Date) -lt $deadline) { Start-Sleep -Seconds 60 }
  $src = "out\$($j.T)-en-1080x1920.mp4"
  if (Test-Path $src) {
    Copy-Item $src "$academy\$($j.N)-EN-1080x1920.mp4" -Force
    Add-Content $log "copied $($j.N)-EN $(Get-Date -Format o)"
  } else {
    Add-Content $log "missing $src $(Get-Date -Format o)"
  }
}
Add-Content $log "en watcher done $(Get-Date -Format o)"
