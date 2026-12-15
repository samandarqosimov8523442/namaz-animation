$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
New-Item -ItemType Directory -Force -Path out\stills | Out-Null
foreach ($f in @(60, 210, 350, 520, 640, 780, 890, 1030)) {
  & $npx remotion still src/index.ts EmptyEn "out\stills\EmptyEn-$f.png" --frame=$f --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> out\stills.log
  Write-Output "EmptyEn $f exit=$LASTEXITCODE"
}
