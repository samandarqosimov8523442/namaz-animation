$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$ac = 'C:\Users\UZLIDER\Desktop\Islam Academy'
$map = @{
  'Tavba-RU' = 'tavba-ru-1080x1920.mp4'
  'Tavba-HI' = 'tavba-hi-1080x1920.mp4'
  'Duo-RU'   = 'duo-ru-1080x1920.mp4'
  'Duo-HI'   = 'duo-hi-1080x1920.mp4'
  'Namoz-HI' = 'namoz-hi-1080x1920.mp4'
}
foreach ($k in $map.Keys) {
  $src = Join-Path (Get-Location) ('out\' + $map[$k])
  if (Test-Path $src) {
    Copy-Item $src (Join-Path $ac ($k + '-1080x1920.mp4')) -Force
    Write-Output "copied $k"
  } else {
    Write-Output "MISSING $src"
  }
}
Write-Output 'done'
