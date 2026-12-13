param([Parameter(Mandatory=$true)][string]$Version)
node (Join-Path $PSScriptRoot "create-note.mjs") $Version
exit $LASTEXITCODE
