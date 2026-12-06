$ErrorActionPreference = 'Stop'

$siteRoot = $PSScriptRoot
$stagePath = Join-Path $siteRoot 'dist'
$expectedStagePath = [System.IO.Path]::GetFullPath($stagePath)

if (Test-Path -LiteralPath $stagePath) {
    $resolvedStagePath = (Resolve-Path -LiteralPath $stagePath).Path
    if ($resolvedStagePath -ne $expectedStagePath -or $resolvedStagePath -eq $siteRoot) {
        throw "Refusing to replace an unexpected staging path: $resolvedStagePath"
    }
    Remove-Item -LiteralPath $resolvedStagePath -Recurse -Force
}

New-Item -ItemType Directory -Path $stagePath | Out-Null
Get-ChildItem -LiteralPath $siteRoot -Filter '*.html' -File | Copy-Item -Destination $stagePath
Copy-Item -LiteralPath (Join-Path $siteRoot 'style.css') -Destination $stagePath
Copy-Item -LiteralPath (Join-Path $siteRoot 'search.js') -Destination $stagePath
Copy-Item -LiteralPath (Join-Path $siteRoot 'features.js') -Destination $stagePath
Copy-Item -LiteralPath (Join-Path $siteRoot 'assets') -Destination $stagePath -Recurse

Write-Host "Static site staged at $stagePath"
Write-Host 'Run: node server.js'
Write-Host 'Then open: http://127.0.0.1:4173/'
