# Copy a finished video and its caption into READY-TO-POST/ with the date in the file name.
#
#   .\tools\ready-to-post.ps1 -Video video\episodes\mark-trap-01\final.mp4 -Caption social\posts\2026-12-15-mark-trap-01\captions.md -Name mark-trap-01
#
# Result (date = today unless -Date is given):
#   READY-TO-POST\2026-12-15_mark-trap-01.mp4
#   READY-TO-POST\2026-12-15_mark-trap-01_caption.md
# If those names already exist, _v2, _v3 ... is added instead of overwriting.
# The originals are never moved or changed.

param(
    [Parameter(Mandatory = $true)][string]$Video,
    [Parameter(Mandatory = $true)][string]$Caption,
    [string]$Name,                      # short slug; default = the video's file name
    [string]$Date = (Get-Date -Format 'yyyy-MM-dd'),
    [string]$Dest                       # default = <workspace>\READY-TO-POST
)

$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
if (-not $Dest) { $Dest = Join-Path $root 'READY-TO-POST' }

foreach ($f in $Video, $Caption) {
    if (-not (Test-Path -LiteralPath $f -PathType Leaf)) { throw "File not found: $f" }
}
if ((Get-Item -LiteralPath $Video).Length -eq 0) { throw "Video is empty: $Video" }
if ($Date -notmatch '^\d{4}-\d{2}-\d{2}$') { throw "Date must be YYYY-MM-DD, got: $Date" }

if (-not $Name) { $Name = [IO.Path]::GetFileNameWithoutExtension($Video) }
$Name = ($Name.ToLower() -replace '[^a-z0-9]+', '-').Trim('-')

New-Item -ItemType Directory -Force -Path $Dest | Out-Null

$vExt = [IO.Path]::GetExtension($Video)
$cExt = [IO.Path]::GetExtension($Caption)
$base = "${Date}_$Name"
$n = 1
while ((Test-Path (Join-Path $Dest "$base$vExt")) -or (Test-Path (Join-Path $Dest "${base}_caption$cExt"))) {
    $n++
    $base = "${Date}_${Name}_v$n"
}

$vOut = Join-Path $Dest "$base$vExt"
$cOut = Join-Path $Dest "${base}_caption$cExt"
Copy-Item -LiteralPath $Video -Destination $vOut
Copy-Item -LiteralPath $Caption -Destination $cOut

Write-Host "Ready to post:"
Write-Host "  $vOut"
Write-Host "  $cOut"
