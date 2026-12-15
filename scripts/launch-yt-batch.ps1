$cmd = 'cmd /c "cd /d C:\Users\UZLIDER\.config\opencode\namaz-animation && node scripts\yt-upload-batch.mjs --manifest out\yt-manifest.json --privacy private --log out\yt-batch.log >> out\yt-batch.out 2>&1"'
$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{CommandLine = $cmd}
Write-Output ("pid=" + $r.ProcessId)
