$dir = 'C:\Users\UZLIDER/.config/opencode/namaz-animation/out/burden-hi'
Get-ChildItem $dir -Filter 'voice-*.wav' | ForEach-Object {
  $n = [int]($_.BaseName -replace 'voice-', '') - 1
  $dest = Join-Path $dir ('voice-{0}.wav' -f $n)
  if ($dest -ne $_.FullName) { Move-Item -Force $_.FullName $dest; Write-Output ("REN {0} -> {1}" -f $_.Name, (Split-Path $dest -Leaf)) }
}
Get-ChildItem $dir -Filter 'voice-*.wav' | ForEach-Object { Write-Output ("FILE " + $_.Name + " " + $_.Length) }
