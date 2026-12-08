# Arrete le Prof IA et l'enleve du demarrage de Windows (Ollama reste installe).
$startup = Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs\Startup\Prof IA Masterclass.vbs"
if (Test-Path $startup) { Remove-Item $startup }
Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*prof-ia-worker.ps1*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
Write-Host "Prof IA arrete. Il ne redemarrera plus avec Windows."
Write-Host "Pour le remettre : double-clic sur INSTALLER-PROF-IA.cmd"
