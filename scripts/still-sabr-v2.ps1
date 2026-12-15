$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
New-Item -ItemType Directory -Force -Path out\stills | Out-Null
& $npx remotion still src/index.ts SabrRu out\stills\sabr-ru-v2.png --frame=300 --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> out\stills\stills.log
Add-Content out\stills\stills.log "=== SabrRu v2 still exit $LASTEXITCODE ==="
Write-Output "exit=$LASTEXITCODE"
