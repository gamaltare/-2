# Generate per-sheikh audio manifest JSON files
# Usage: Run this script in the project root (PowerShell)

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectRoot

$audioRoot = Join-Path $projectRoot 'اصوات قرءان'
$manifestsDir = Join-Path $projectRoot 'manifests'
if (-not (Test-Path $manifestsDir)) { New-Item -Path $manifestsDir -ItemType Directory | Out-Null }

$sheikhsFile = Join-Path $projectRoot 'sheikhs.json'
$surahsFile = Join-Path $projectRoot 'surahs.json'

if (-not (Test-Path $sheikhsFile)) { Write-Error "sheikhs.json not found at $sheikhsFile"; exit 1 }
if (-not (Test-Path $surahsFile)) { Write-Error "surahs.json not found at $surahsFile"; exit 1 }

$sheikhs = Get-Content $sheikhsFile -Raw | ConvertFrom-Json
$surahs = Get-Content $surahsFile -Raw | ConvertFrom-Json

Write-Host "Found" $sheikhs.Count "sheikhs and" $surahs.Count "surahs."

foreach ($sheikh in $sheikhs) {
    $folderName = $sheikh.folder
    $sheikhAudioDir = Join-Path $audioRoot $folderName
    $manifest = @()

    for ($i = 1; $i -le 114; $i++) {
        $num = '{0:D3}' -f $i
        $fileName = "$num.mp3"
        $relPath = "اصوات قرءان/$folderName/$fileName"
        $fullPath = Join-Path $projectRoot $relPath

        $surah = $surahs | Where-Object { $_.number -eq $i }
        $entry = [ordered]@{
            number = $i
            name = $surah.name
            filename = $fileName
            path = $relPath
            exists = (Test-Path $fullPath)
        }
        $manifest += $entry
    }

    $outFile = Join-Path $manifestsDir ("$($folderName).json")
    $json = $manifest | ConvertTo-Json -Depth 4 -Compress
    $json | Out-File -FilePath $outFile -Encoding utf8
    Write-Host "Wrote manifest for $($sheikh.name) -> $outFile"
}

Write-Host 'Done. Check the manifests directory.'