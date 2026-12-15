# Tillarni birlashtirib, klon ovoz bilan yozadi: powershell -File scripts\run-multilang.ps1 -Langs ms,bn
param([string]$Langs = 'ms')
Set-Location 'C:\Users\UZLIDER\.config\opencode\namaz-animation'
if (-not $env:SPEKO_API_KEY) { throw 'SPEKO_API_KEY yoq' }
node -e "const fs=require('fs');const p='voice/ramadan-translations.json';const clean=(s)=>s.replace(/^\uFEFF/,'').replace(/\0+$/,'');const base=JSON.parse(clean(fs.readFileSync(p,'utf8')));for(const f of fs.readdirSync('voice').filter(x=>/^ramadan-[a-z]{2}\.json$/.test(x))){const k=f.slice(8,10);base[k]=JSON.parse(clean(fs.readFileSync('voice/'+f,'utf8')))[k];}fs.writeFileSync(p,JSON.stringify(base,null,2));console.log('langs='+Object.keys(base).join(','));"
node scripts\build-ramadan-multilang.mjs --langs $Langs 2>&1 | Tee-Object -FilePath out\ramadan-multilang.log
