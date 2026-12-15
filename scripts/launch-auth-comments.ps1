$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
Get-NetTCPConnection -LocalPort 43817 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
Start-Sleep -Seconds 1
Remove-Item out\yt-auth-comments.out, out\yt-auth-comments.err -Force -ErrorAction SilentlyContinue
$node = 'C:\Program Files\nodejs\node.exe'
$auth = 'C:\Users\UZLIDER\.config\opencode\namaz-animation\scripts\yt-auth-comments.mjs'
$p = Start-Process -FilePath $node -ArgumentList @($auth) -RedirectStandardOutput 'C:\Users\UZLIDER\.config\opencode\namaz-animation\out\yt-auth-comments.out' -RedirectStandardError 'C:\Users\UZLIDER\.config\opencode\namaz-animation\out\yt-auth-comments.err' -WindowStyle Hidden -PassThru
Start-Sleep -Seconds 3
Write-Output ("pid=" + $p.Id)
$line = Get-Content out\yt-auth-comments.out -Encoding UTF8 -ErrorAction SilentlyContinue | Select-String 'AUTH_URL::'
if ($line) {
  $url = ($line.Line -replace '^AUTH_URL::', '')
  Set-Content -Path out\yt-auth-comments.url -Value $url -Encoding UTF8
  Write-Output 'AUTH_URL_SAVED'
}
