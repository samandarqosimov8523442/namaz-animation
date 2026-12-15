# Fatiha seriyasini bo'laklab render qilish: JPEG sequence -> har bo'lakni mp4 ga kodlash -> birlashtirish -> ovoz qo'shish.
# Ishlatish:
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\render-fatiha-chunks.ps1 -Comp FatihaRu -Slug fatiha-ru -Total 4361 -Audio public\voice-ru-fatiha-mix.mp3 -Out out\fatiha-ru-long.mp4
param(
  [string]$Comp = 'FatihaRu',
  [string]$Slug = 'fatiha-ru',
  [int]$Total = 4361,
  [string]$Audio = 'public\voice-ru-fatiha-mix.mp3',
  [string]$Out = 'out\fatiha-ru-long.mp4',
  [int]$Chunk = 600
)
$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$npx = 'C:\Program Files\nodejs\npx.cmd'
$ffmpeg = 'C:\Users\UZLIDER\.config\opencode\video-studio\node_modules\ffmpeg-static\ffmpeg.exe'
$log = "out\$Slug-render.log"
Add-Content $log "=== start $Slug ($Comp, $Total kadr) $(Get-Date -Format o) ==="
New-Item -ItemType Directory -Force -Path "out\$Slug-parts" | Out-Null

for ($start = 0; $start -lt $Total; $start += $Chunk) {
  $end = [Math]::Min($start + $Chunk - 1, $Total - 1)
  $dir = "out\$Slug-seq\$start"
  $part = "out\$Slug-parts\part-$start.mp4"
  if (Test-Path $part) { Add-Content $log "part $start exists, skip"; continue }
  Remove-Item $dir -Recurse -ErrorAction SilentlyContinue
  $ok = $false
  for ($attempt = 1; $attempt -le 3; $attempt++) {
    Add-Content $log "chunk $start-$end attempt $attempt $(Get-Date -Format o)"
    & $npx remotion render src/index.ts $Comp $dir --sequence --frames="$start-$end" --muted --concurrency=4 *>> $log
    if ($LASTEXITCODE -eq 0) { $ok = $true; break }
    Start-Sleep -Seconds 5
  }
  if (-not $ok) { Add-Content $log "CHUNK $start FAILED"; exit 1 }
  $files = @(Get-ChildItem $dir -Filter *.jpeg)
  if ($files.Count -eq 0) { Add-Content $log "CHUNK $start EMPTY"; exit 1 }
  $nums = $files | ForEach-Object { [int]($_.BaseName -replace '\D', '') }
  $min = ($nums | Measure-Object -Minimum).Minimum
  $max = ($nums | Measure-Object -Maximum).Maximum
  $digits = (($files[0].BaseName -replace '\D', '').Length)
  Add-Content $log "chunk $start frames $min..$max ($($files.Count))"
  if (($max - $min + 1) -ne $files.Count) { Add-Content $log "CHUNK $start GAP"; exit 1 }
  $pattern = "$dir\element-%0$($digits)d.jpeg"
  & $ffmpeg -y -hide_banner -loglevel error -framerate 30 -start_number $min -i $pattern -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p $part
  if ($LASTEXITCODE -ne 0) { Add-Content $log "ENCODE $start FAILED"; exit 1 }
  Add-Content $log "part $start done $(Get-Date -Format o)"
  Remove-Item $dir -Recurse -ErrorAction SilentlyContinue
}

$list = "out\$Slug-parts\list.txt"
Get-ChildItem "out\$Slug-parts\part-*.mp4" | Sort-Object { [int]($_.BaseName -replace '\D', '') } | ForEach-Object { "file '$($_.FullName -replace '\\','/')'" } | Set-Content $list -Encoding ascii
& $ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i $list -i $Audio -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest $Out
if ($LASTEXITCODE -ne 0) { Add-Content $log "CONCAT FAILED"; exit 1 }
Add-Content $log "=== final done $(Get-Date -Format o): $Out ==="
