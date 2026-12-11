param([int]$Port = 3127)
Set-Location $PSScriptRoot
if (-not (Test-Path node_modules)) { npm ci; if ($LASTEXITCODE) { exit $LASTEXITCODE } }
npm run dev -- --port $Port