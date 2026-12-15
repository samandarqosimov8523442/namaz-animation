$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
New-Item -ItemType Directory -Force -Path out\stills | Out-Null
& $npx remotion still src/index.ts NamozRu out\stills\namoz-ru-3d.png --frame=300 --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> out\stills\stills.log
Add-Content out\stills\stills.log "=== NamozRu 3D still exit $LASTEXITCODE ==="
Write-Output "exit=$LASTEXITCODE"
