$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
& 'C:\Program Files\nodejs\node.exe' scripts\yt-comment.mjs rY_P-Vu636M "Astaghfirullah. Save this for the night you fall again - and come back, every time." *> out\yt-comment-fall.log
Get-Content out\yt-comment-fall.log -Encoding UTF8 | Select-Object -Last 3
