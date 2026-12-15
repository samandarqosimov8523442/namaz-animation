$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\en-upload2.log'
$up = 'C:\Users\UZLIDER\.config\opencode\video-studio\scripts\youtube-upload.mjs'
$jobs = @(
  @{N = 'Shukr'; File = 'out\shukr-en-1080x1920.mp4'; Title = 'Shukr - Gratitude | A Powerful Reminder'},
  @{N = 'Tavba'; File = 'out\tavba-en-1080x1920.mp4'; Title = 'Tawba - Return to Allah | It Is Never Too Late'},
  @{N = 'Duo';   File = 'out\duo-en-1080x1920.mp4';   Title = 'Dua - Talk to Allah | He Always Answers'},
  @{N = 'Namoz'; File = 'out\namoz-en-1080x1920.mp4'; Title = 'Salah - The First Question on Judgment Day'}
)
Add-Content $log "=== uploader2 start $(Get-Date -Format o) ==="
foreach ($j in $jobs) {
  if (-not (Test-Path $j.File)) { Add-Content $log "MISSING $($j.File)"; continue }
  for ($a = 1; $a -le 3; $a++) {
    $out = & node $up --file $j.File --title $j.Title --privacy private --language en --tags 'islam,allah,reminder,quran,dua,salah' 2>&1
    $code = $LASTEXITCODE
    $out | Add-Content $log
    Add-Content $log "upload $($j.N) attempt $a exit $code $(Get-Date -Format o)"
    if ($code -eq 0) { break }
    Start-Sleep -Seconds 20
  }
}
Add-Content $log "=== uploader2 done $(Get-Date -Format o) ==="
