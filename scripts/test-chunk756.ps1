# Bitta chunkni sinash: 756-881. Xato bo'lsa, sababi out\chunk756.log da ko'rinadi.
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
$log = 'out\chunk756.log'
"=== TEST chunk 756-881 $(Get-Date -Format o) ===" | Out-File -Encoding utf8 $log
npx.cmd remotion render RamadanEn 'out\ramadan-parts\part-0756.mp4' --frames=756-881 --muted --image-format=jpeg --jpeg-quality=95 --concurrency=4 --codec=h264 *>> $log
"EXIT=$LASTEXITCODE $(Get-Date -Format o)" | Out-File -Append -Encoding utf8 $log
