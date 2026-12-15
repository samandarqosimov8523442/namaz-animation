$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\en-upload.log'
$up = 'C:\Users\UZLIDER\.config\opencode\video-studio\scripts\youtube-upload.mjs'
$jobs = @(
  @{T = 'shukr'; C = 'ShukrEn'; Title = 'Shukr - Gratitude | A Powerful Reminder'},
  @{T = 'tavba'; C = 'TavbaEn'; Title = 'Tawba - Return to Allah | It Is Never Too Late'},
  @{T = 'duo'; C = 'DuoEn'; Title = 'Dua - Talk to Allah | He Always Answers'},
  @{T = 'namoz'; C = 'NamozEn'; Title = 'Salah - The First Question on Judgment Day'}
)
Add-Content $log "uploader start $(Get-Date -Format o)"
foreach ($j in $jobs) {
  $deadline = (Get-Date).AddHours(4)
  while (-not (Test-Path "out\.$($j.T)-$($j.C).done") -and (Get-Date) -lt $deadline) { Start-Sleep -Seconds 60 }
  $file = "out\$($j.T)-en-1080x1920.mp4"
  if (-not (Test-Path $file)) { Add-Content $log "missing $file"; continue }
  for ($a = 1; $a -le 3; $a++) {
    & node $up --file $file --title $j.Title --privacy private --language en --tags "islam,allah,reminder,quran,dua" *>> $log
    $code = $LASTEXITCODE
    Add-Content $log "upload $($j.C) attempt $a exit $code $(Get-Date -Format o)"
    if ($code -eq 0) { break }
    Start-Sleep -Seconds 30
  }
}
Add-Content $log "uploader done $(Get-Date -Format o)"
