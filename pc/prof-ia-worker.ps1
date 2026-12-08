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
$utf8 = New-Object System.Text.UTF8Encoding($false)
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

# Telecharge un modele s'il manque (le site choisit le modele, ce PC s'adapte tout seul)
function Get-ModelIfMissing($name) {
  if (-not $name) { return }
  try { Invoke-WebRequest "$Ollama/api/show" -Method Post -Body $utf8.GetBytes((@{ model = $name } | ConvertTo-Json -Compress)) -ContentType "application/json" -UseBasicParsing -TimeoutSec 20 | Out-Null; return } catch {}
  Write-Log "Modele $name absent : telechargement..."
  try {
    Invoke-WebRequest "$Ollama/api/pull" -Method Post -Body $utf8.GetBytes((@{ model = $name; stream = $false } | ConvertTo-Json -Compress)) -ContentType "application/json" -UseBasicParsing -TimeoutSec 3600 | Out-Null
    Write-Log "Modele $name pret"
  } catch { Write-Log ("Echec du telechargement de $name : " + $_.Exception.Message) }
}

# Mise a jour automatique : si ce fichier est remplace, le programme se relance avec la nouvelle version
$Self = $PSCommandPath
$SelfTime = (Get-Item $Self).LastWriteTimeUtc
$PsExe = (Get-Process -Id $PID).Path
function Restart-IfUpdated {
  $t = (Get-Item $Self).LastWriteTimeUtc
  if ($t -eq $script:SelfTime) { return }
  $script:SelfTime = $t
  Start-Sleep -Seconds 2   # laisse le temps a la copie du nouveau fichier de se terminer
  Write-Log "Nouvelle version du programme : redemarrage"
  try {
    $mutex.ReleaseMutex(); $mutex.Dispose()
    $a = @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "`"$Self`"")
    if ($IsWindows -or $env:OS -eq "Windows_NT") { Start-Process -FilePath $PsExe -ArgumentList (@("-WindowStyle", "Hidden") + $a) -WindowStyle Hidden }
    else { Start-Process -FilePath $PsExe -ArgumentList $a }
    exit
  } catch { Write-Log ("Relance impossible, l'ancienne version continue : " + $_.Exception.Message) }
}

$Headers = @{ Authorization = "Bearer $Token" }
Write-Log "Demarrage du Prof IA"
Start-OllamaIfNeeded
$fails = 0
while ($true) {
  Restart-IfUpdated
  try {
    $r = Invoke-WebRequest "$Server/api/ai-worker/next" -Headers $Headers -UseBasicParsing -TimeoutSec 45
    $fails = 0
    if ($r.StatusCode -eq 200) {
      $job = $utf8.GetString($r.RawContentStream.ToArray()) | ConvertFrom-Json
      Start-OllamaIfNeeded
      $t0 = Get-Date
      $bodyBytes = $utf8.GetBytes([string]$job.body)
      $out = $null
      for ($try = 1; $try -le 2 -and $null -eq $out; $try++) {
        try {
          $o = Invoke-WebRequest "$Ollama/api/chat" -Method Post -Body $bodyBytes -ContentType "application/json; charset=utf-8" -UseBasicParsing -TimeoutSec 295
          $out = $o.RawContentStream.ToArray()
        } catch {
          $msg = $_.Exception.Message
          $code = 0; try { $code = [int]$_.Exception.Response.StatusCode } catch {}
          if ($try -eq 1 -and $code -eq 404) {
            $model = $null; try { $model = ([string]$job.body | ConvertFrom-Json).model } catch {}
            Get-ModelIfMissing $model
          } else { $out = $utf8.GetBytes((@{ error = $msg } | ConvertTo-Json -Compress)) }
        }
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
