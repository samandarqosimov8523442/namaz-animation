$t = Get-Content 'C:\Users\UZLIDER\.local\share\opencode\tool-output\tool_259c9c39b001uAfiWNUpRsutri' -Raw
$bs = [char]92
$re = 'https://[^"' + $bs + 's]+'
$urls = @([regex]::Matches($t, $re) | ForEach-Object { $_.Value } | Select-Object -Unique)
$dir = 'C:\Users\UZLIDER/.config/opencode/namaz-animation/out/burden-hi'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$i = 0
foreach ($u in $urls) {
  $i++
  $out = Join-Path $dir ('voice-{0:D2}.wav' -f $i)
  Write-Output ("DL {0} -> {1}" -f $i, $out)
  & curl.exe -L -o $out $u | Out-Null
}
Write-Output ("DONE count=" + $urls.Count)
Write-Output ("DIR=" + $dir)
