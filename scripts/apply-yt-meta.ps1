$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$rows = @(
  @{Id='kuk1Si3KOWc'; Title='Shukr — Gratitude Is the Key to More | Islamic Reminder'; Desc='out\desc-shukr.txt'; Tags='shukr,gratitude,alhamdulillah,islam,quran,allah,barakah,islamic reminder,islamic shorts,muslim'},
  @{Id='JI504yeEkf8'; Title='Tawbah — You Are Not Too Far Gone | Islamic Reminder'; Desc='out\desc-tavba.txt'; Tags='tawbah,repentance,islam,allah,mercy,quran,forgiveness,islamic reminder,islamic shorts,muslim'},
  @{Id='qJMi1D1LoMY'; Title='Dua — He Is Closer Than You Think | Islamic Reminder'; Desc='out\desc-duo.txt'; Tags='dua,supplication,islam,allah,quran,prayer,islamic reminder,islamic shorts,muslim'},
  @{Id='qkSgCtraYmQ'; Title='Salah — The First Question on Judgment Day | Islamic Reminder'; Desc='out\desc-namoz.txt'; Tags='salah,namaz,prayer,islam,quran,judgment day,islamic reminder,islamic shorts,muslim'}
)
foreach ($r in $rows) {
  Write-Output "=== $($r.Id) ==="
  & node scripts\yt-update.mjs --id $r.Id --title $r.Title --desc-file $r.Desc --tags $r.Tags --lang en 2>&1
  Write-Output "exit=$LASTEXITCODE"
}
