# Prof IA Masterclass - fait le lien entre le site et le modele local (Ollama).
# Ce programme va lui-meme chercher les questions sur le site et y renvoie les reponses :
# aucun port n'est ouvert sur ce PC, rien n'est accessible depuis Internet.
$Server = "https://maths.zetsu.fr"
$Token  = "__TOKEN__"
$Ollama = "http://127.0.0.1:11434"

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$Log = Join-Path $PSScriptRoot "prof-ia.log"
function Write-Log($m) {
  try {
    if ((Test-Path $Log) -and (Get-Item $Log).Length -gt 1MB) { Remove-Item $Log }
    Add-Content -Path $Log -Value ("{0}  {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $m)
  } catch {}
}

# Une seule copie du programme a la fois
$created = $false
$mutex = New-Object System.Threading.Mutex($true, "Local\MasterclassProfIA", [ref]$created)
if (-not $created) { exit }

$OllamaExe = Join-Path $env:LOCALAPPDATA "Programs\Ollama\ollama.exe"
function Start-OllamaIfNeeded {
  try { Invoke-WebRequest "$Ollama/api/version" -UseBasicParsing -TimeoutSec 3 | Out-Null; return } catch {}
  Write-Log "Ollama ne repond pas : demarrage"
  $exe = "ollama"; if (Test-Path $OllamaExe) { $exe = $OllamaExe }
  Start-Process -FilePath $exe -ArgumentList "serve" -WindowStyle Hidden
  Start-Sleep -Seconds 8
}

$Headers = @{ Authorization = "Bearer $Token" }
$utf8 = New-Object System.Text.UTF8Encoding($false)
Write-Log "Demarrage du Prof IA"
Start-OllamaIfNeeded
$fails = 0
while ($true) {
  try {
    $r = Invoke-WebRequest "$Server/api/ai-worker/next" -Headers $Headers -UseBasicParsing -TimeoutSec 45
    $fails = 0
    if ($r.StatusCode -eq 200) {
      $job = $utf8.GetString($r.RawContentStream.ToArray()) | ConvertFrom-Json
      Start-OllamaIfNeeded
      $t0 = Get-Date
      try {
        $o = Invoke-WebRequest "$Ollama/api/chat" -Method Post -Body $utf8.GetBytes([string]$job.body) -ContentType "application/json; charset=utf-8" -UseBasicParsing -TimeoutSec 280
        $out = $o.RawContentStream.ToArray()
      } catch {
        $out = $utf8.GetBytes((@{ error = $_.Exception.Message } | ConvertTo-Json -Compress))
      }
      Write-Log ("Question traitee en {0:N0} s" -f ((Get-Date) - $t0).TotalSeconds)
      Invoke-WebRequest ("$Server/api/ai-worker/result?id=" + $job.id) -Method Post -Headers $Headers -Body $out -ContentType "text/plain; charset=utf-8" -UseBasicParsing -TimeoutSec 30 | Out-Null
    }
  } catch {
    $fails++
    $code = 0; try { $code = [int]$_.Exception.Response.StatusCode } catch {}
    if ($code -eq 401) { Write-Log "Jeton refuse par le site (401) : nouvel essai dans 10 min"; Start-Sleep -Seconds 600 }
    else { Write-Log ("Erreur : " + $_.Exception.Message); Start-Sleep -Seconds ([Math]::Min(60, 5 * $fails)) }
  }
}
