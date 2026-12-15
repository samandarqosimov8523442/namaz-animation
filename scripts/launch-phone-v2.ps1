$cmd = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File "C:\Users\UZLIDER\.config\opencode\namaz-animation\scripts\render-phone-v2.ps1"'
$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{CommandLine = $cmd; CurrentDirectory = 'C:\Users\UZLIDER\.config\opencode\namaz-animation'}
Write-Output ("pid=" + $r.ProcessId + " code=" + $r.ReturnValue)
