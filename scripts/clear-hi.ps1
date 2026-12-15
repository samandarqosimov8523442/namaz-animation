$dir = 'C:\Users\UZLIDER/.config/opencode/namaz-animation/out/burden-hi'
Get-ChildItem $dir -Filter 'voice-*.wav' -File | Remove-Item -Force -ErrorAction SilentlyContinue
Write-Output ("CLEARED count=" + (Get-ChildItem $dir -Filter 'voice-*.wav' -File).Count)
