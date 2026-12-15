$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
New-Item -ItemType Directory -Force -Path out\stills | Out-Null

$jobs = @(
  @{Comp = 'Names30En'; Out = 'out\stills\names30-en-name.png'; Frame = 300},
  @{Comp = 'Names30Hi'; Out = 'out\stills\names30-hi-name.png'; Frame = 300},
  @{Comp = 'Names30Hi'; Out = 'out\stills\names30-hi-cta.png'; Frame = 5300}
)
foreach ($j in $jobs) {
  & $npx remotion still src/index.ts $j.Comp $j.Out --frame=$($j.Frame) --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> out\stills\stills.log
  Add-Content out\stills\stills.log "=== $($j.Comp) frame $($j.Frame) exit $LASTEXITCODE ==="
}
