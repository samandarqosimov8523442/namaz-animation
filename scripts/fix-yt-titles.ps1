$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$rows = @(
  @{Id='kuk1Si3KOWc'; Title='Shukr - Gratitude Is the Key to More | Islamic Reminder'},
  @{Id='JI504yeEkf8'; Title='Tawbah - You Are Not Too Far Gone | Islamic Reminder'},
  @{Id='qJMi1D1LoMY'; Title='Dua - He Is Closer Than You Think | Islamic Reminder'},
  @{Id='qkSgCtraYmQ'; Title='Salah - The First Question on Judgment Day | Islamic Reminder'}
)
foreach ($r in $rows) {
  & node scripts\yt-update.mjs --id $r.Id --title $r.Title --lang en 2>&1 | Out-Null
  Write-Output "$($r.Id) exit=$LASTEXITCODE"
}
