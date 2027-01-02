[CmdletBinding()]
param(
 [Parameter(Mandatory,Position=0)][ValidatePattern('^[a-z]+$')][string]$Group,
 [Parameter(Mandatory,Position=1)][ValidatePattern('^[a-z-]+$')][string]$Action,
 [Parameter(Position=2)][hashtable]$Data=@{},
 [string]$Session, [string]$Window, [string]$Map, [string]$Snapshot,
 [int]$Timeout=90, [switch]$Async, [switch]$DryRun, [string]$Cli
)
$ErrorActionPreference="Stop"
if (!$Cli) { $Cli=$env:ORBIS_CLI }
if (!$Cli) {
 $candidates=@()
 $active=@(Get-Process -Name Orbis -ErrorAction SilentlyContinue | Where-Object Path | ForEach-Object {Join-Path (Split-Path -Parent $_.Path) 'orbis-cli.exe'} | Select-Object -Unique)
 if ($active.Count -gt 1) { throw "Set -Cli to the intended Orbis installation." }
 $candidates+=$active
 $candidates+=Join-Path $env:LOCALAPPDATA 'Programs\Orbis\orbis-cli.exe'
 $Cli=$candidates | Where-Object {Test-Path -LiteralPath $_ -PathType Leaf} | Select-Object -First 1
}
if (!$Cli -or [IO.Path]::GetFileName($Cli) -ne 'orbis-cli.exe') { throw "Start Orbis 0.4.10 with Bridge v1 or specify -Cli with the full orbis-cli.exe path." }
$argv=@($Group,$Action,'--json','--timeout',$Timeout,'--input','-')
if (!$Async) { $argv+='--wait' }
if ($DryRun) { $argv+='--dry-run' }
foreach ($k in 'Session','Window','Map','Snapshot') {
 $id=Get-Variable -Name $k -ValueOnly
 if ($id) {
  if ($id -notmatch '^[a-zA-Z0-9_-]+$') { throw "Invalid ID" }
  $argv+=@("--$($k.ToLowerInvariant())",$id)
 }
}
$start=New-Object System.Diagnostics.ProcessStartInfo
$start.FileName=(Resolve-Path -LiteralPath $Cli).Path
$start.Arguments=$argv -join ' '
$start.UseShellExecute=$false
$start.RedirectStandardInput=$true
$start.RedirectStandardOutput=$true
$start.StandardOutputEncoding=[Text.Encoding]::UTF8
$start.CreateNoWindow=$true
$proc=[Diagnostics.Process]::Start($start)
try {
 $bytes=[Text.Encoding]::UTF8.GetBytes((ConvertTo-Json -InputObject $Data -Compress -Depth 50))
 $proc.StandardInput.BaseStream.Write($bytes,0,$bytes.Length)
 $proc.StandardInput.Close()
 $result=$proc.StandardOutput.ReadToEnd()
 $proc.WaitForExit()
 if (!$result) { throw "No JSON from CLI, exit $($proc.ExitCode)" }
 $result
} finally { $proc.Dispose() }
