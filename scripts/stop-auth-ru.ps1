$ErrorActionPreference = 'Continue'
Get-NetTCPConnection -LocalPort 43817 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
Write-Output 'auth listener stopped'
