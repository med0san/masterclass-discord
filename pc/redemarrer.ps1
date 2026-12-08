# Relance le Prof IA (arrete l'ancienne copie puis demarre la nouvelle).
Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*prof-ia-worker.ps1*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
Start-Sleep -Seconds 1
$vbs = Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs\Startup\Prof IA Masterclass.vbs"
if (Test-Path $vbs) { Start-Process -FilePath "wscript.exe" -ArgumentList ('"' + $vbs + '"') }
Write-Host "Prof IA relance."
