$ErrorActionPreference = 'Stop'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
$css = (Invoke-WebRequest -Uri 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&display=swap' -UserAgent $ua -UseBasicParsing).Content
$blocks = [regex]::Matches($css, '@font-face\s*\{[^}]+\}')
Write-Output ("blocks=" + $blocks.Count)
foreach ($b in $blocks) {
  $t = $b.Value
  if ($t -match 'unicode-range:([^;]+);' -and $Matches[1] -match 'U\+0900') {
    $w = if ($t -match 'font-weight:\s*(\d+)') { $Matches[1] } else { '400' }
    $u = if ($t -match 'url\((https://[^)]+)\)') { $Matches[1] } else { $null }
    if ($u) {
      $out = "public/fonts/noto-devanagari-$w-normal.woff2"
      Invoke-WebRequest -Uri $u -OutFile $out -UseBasicParsing
      Write-Output ("SAVED " + $out + " " + (Get-Item $out).Length)
    }
  }
}
