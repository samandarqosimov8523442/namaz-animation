# Speko MCP HTTP orqali ovoz sintez qilib, fayllarni saqlaydi (bridge server kerak emas).
#   powershell -File scripts/tts-speko.ps1 -Json out\tts-batch.json -Key sk_live_...
# JSON: { voice: "...", clips: [ { lang, dir, name, text } ] }
param(
  [Parameter(Mandatory = $true)][string]$Json,
  [Parameter(Mandatory = $true)][string]$Key
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$batch = Get-Content $Json -Raw -Encoding UTF8 | ConvertFrom-Json

foreach ($clip in $batch.clips) {
  $payload = @{
    jsonrpc = '2.0'; id = 1; method = 'tools/call'
    params  = @{
      name      = 'audio.synthesize'
      arguments = @{ body = @{ text = $clip.text; intent = @{ language = $clip.lang; optimizeFor = 'accuracy' }; voice = $batch.voice; spokenForm = $true } }
    }
  } | ConvertTo-Json -Depth 12 -Compress

  $resp = Invoke-WebRequest -Uri 'https://mcp.speko.ai/mcp' -Method Post -Headers @{ Authorization = "Bearer $Key"; Accept = 'application/json, text/event-stream' } -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($payload)) -UseBasicParsing
  $raw = [string]$resp.Content
  $m = [regex]::Match($raw, 'url\\":\\"(https[^\\]+?)\\"')
  if (-not $m.Success) { $m = [regex]::Match($raw, '"url":"(https[^"]+)"') }
  $audioUrl = $m.Groups[1].Value -replace '\\/', '/' -replace '\\u0026', '&'
  if (-not $audioUrl) { Write-Output ("FAIL " + $clip.name + " " + $raw.Substring(0, [Math]::Min(160, $raw.Length))); continue }
  $dir = Join-Path (Get-Location) $clip.dir
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  Invoke-WebRequest -Uri $audioUrl -OutFile (Join-Path $dir $clip.name) -UseBasicParsing
  Write-Output ("OK " + $clip.name)
}
