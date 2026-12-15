Remove-Item 'out\sabr-ru-1080x1920.mp4' -Force -ErrorAction SilentlyContinue
Remove-Item 'out\.sabr-SabrRu.done' -Force -ErrorAction SilentlyContinue
$cmd = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File "C:\Users\UZLIDER\.config\opencode\namaz-animation\scripts\render-topic.ps1" -Topic sabr -Langs ru'
$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{CommandLine = $cmd; CurrentDirectory = 'C:\Users\UZLIDER\.config\opencode\namaz-animation'}
Write-Output ("pid=" + $r.ProcessId + " code=" + $r.ReturnValue)
