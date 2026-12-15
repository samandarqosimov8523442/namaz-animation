$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$jobs = @(
  @{C='ShukrRuV2'; F=213},
  @{C='ShukrRuV2'; F=767},
  @{C='TavbaRuV2'; F=30},
  @{C='TavbaRuV2'; F=560},
  @{C='DuoRuV2'; F=250},
  @{C='DuoRuV2'; F=700},
  @{C='SabrRuV2'; F=300}
)
foreach ($j in $jobs) {
  $out = "out\stills\$($j.C)-$($j.F).png"
  & $npx remotion still src/index.ts $j.C $out --frame=$($j.F) --browser-executable=$chrome --chrome-mode=chrome-for-testing *>> out\stills.log
  Write-Output "$($j.C) $($j.F) exit=$LASTEXITCODE"
}
