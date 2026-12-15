$ErrorActionPreference = 'Continue'
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'

# Yangi uslubda qayta render qilinadigan videolar (Namoz RU 3D allaqachon yangi)
$jobs = @(
  'shukr-ShukrRu', 'shukr-ShukrEn', 'shukr-ShukrHi',
  'tavba-TavbaRu', 'tavba-TavbaEn', 'tavba-TavbaHi',
  'duo-DuoRu', 'duo-DuoEn', 'duo-DuoHi',
  'namoz-NamozEn', 'namoz-NamozHi'
)
foreach ($j in $jobs) {
  $Topic, $Comp = $j.Split('-')
  $lang = $Comp.Substring($Comp.Length - 2).ToLower()
  Remove-Item "out\$Topic-$lang-1080x1920.mp4" -Force -ErrorAction SilentlyContinue
  Remove-Item "out\.$Topic-$Comp.done" -Force -ErrorAction SilentlyContinue
  Write-Output "RESET $Topic $Comp"
}

$cmd = 'powershell.exe -NoProfile -ExecutionPolicy Bypass -File "C:\Users\UZLIDER\.config\opencode\namaz-animation\scripts\render-chain.ps1"'
$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{CommandLine = $cmd; CurrentDirectory = 'C:\Users\UZLIDER\.config\opencode\namaz-animation'}
Write-Output ("pid=" + $r.ProcessId + " code=" + $r.ReturnValue)
