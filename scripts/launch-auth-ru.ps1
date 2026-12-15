$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
# portni bo'shatish
Get-NetTCPConnection -LocalPort 43817 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
Start-Sleep -Seconds 2
Remove-Item out\yt-auth-ru.out, out\yt-auth-ru.err -Force -ErrorAction SilentlyContinue
$node = 'C:\Program Files\nodejs\node.exe'
$auth = 'C:\Users\UZLIDER\.config\opencode\skills\youtube-autopilot\references\yt-auth.mjs'
$p = Start-Process -FilePath $node -ArgumentList @($auth, '--channel', 'ru', '--scope', 'full') -RedirectStandardOutput 'C:\Users\UZLIDER\.config\opencode\namaz-animation\out\yt-auth-ru.out' -RedirectStandardError 'C:\Users\UZLIDER\.config\opencode\namaz-animation\out\yt-auth-ru.err' -WindowStyle Hidden -PassThru
Start-Sleep -Seconds 3
Write-Output ("pid=" + $p.Id)
Get-Content out\yt-auth-ru.out -ErrorAction SilentlyContinue
