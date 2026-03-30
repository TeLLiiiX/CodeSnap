# Kopiert offizielle Teil-2-PDFs in das Projekt unter public/assets/game/aufgaben
# Passe $SourceRoot an deinen Ordner „Teil 2 - Prüfungen“ an.

param(
    [string] $SourceRoot = "$env:USERPROFILE\OneDrive - Läpple Ausbildungs GmbH\Desktop\ler\neue Prüfungsordnung ab So2022\neue Prüfungsordnung ab So2022\Teil 2 - Prüfungen"
)

$ErrorActionPreference = "Stop"
$Dest = Join-Path $PSScriptRoot "..\public\assets\game\aufgaben" | Resolve-Path

if (-not (Test-Path -LiteralPath $SourceRoot)) {
    Write-Host "Quelle nicht gefunden: $SourceRoot" -ForegroundColor Red
    Write-Host "Bitte Parameter -SourceRoot setzen oder Ordner anlegen."
    exit 1
}

Write-Host "Ziel: $Dest"
Get-ChildItem -LiteralPath $SourceRoot -Directory | ForEach-Object {
    $name = $_.Name
    if ($name -match 'Teil\s*2|teil2|_Teil2') {
        $target = Join-Path $Dest $name
        New-Item -ItemType Directory -Force -Path $target | Out-Null
        robocopy $_.FullName $target *.pdf /S /XO /NFL /NDL /NJH /NJS | Out-Null
        if ($LASTEXITCODE -ge 8) { throw "robocopy Fehler (Code $LASTEXITCODE): $name" }
        Write-Host "  … $name"
    }
}

Write-Host "Fertig. Danach im Projektordner: npm run teil2:manifest" -ForegroundColor Green
