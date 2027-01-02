# Download only after the user requests an import. The desktop never follows a URL.
[CmdletBinding()]
param(
 [Parameter(Mandatory)][uri]$Source,
 [Parameter(Mandatory)][ValidatePattern('^[A-Za-z0-9][A-Za-z0-9._-]{0,108}\.tiff?$')][string]$Filename,
 [Parameter(Mandatory)][string]$Session,
 [Parameter(Mandatory)][string]$Window,
 [Parameter(Mandatory)][string]$Map,
 [Parameter(Mandatory)][string]$Snapshot,
 [ValidateRange(1,8589934592)][long]$MaxBytes=268435456,
 [ValidatePattern('^[a-fA-F0-9]{64}$')][string]$PublisherSha256,
 [string]$Cli, [switch]$Approved
)
$ErrorActionPreference='Stop'
if(!$Approved){throw 'User authorization to download and add a layer is required.'}
if(!$Source.IsAbsoluteUri -or $Source.Scheme -ne 'https' -or !$Source.IsDefaultPort -or $Source.UserInfo -or $Source.Query -or $Source.Fragment -or
   $Source.DnsSafeHost -notmatch '(^|\.)(nasa\.gov|usgs\.gov|esa\.int|asu\.edu|jaxa\.jp|dlr\.de)$'){throw 'Use a verified official direct HTTPS URL.'}
$call=Join-Path $PSScriptRoot 'invoke-orbis.ps1'
$target=@{Session=$Session;Window=$Window;Map=$Map;Snapshot=$Snapshot;Cli=$Cli;Timeout=600}
function Invoke-OrbisImportStep($groupName,$verbName,$payload){
 $r=& $call $groupName $verbName $payload @target | ConvertFrom-Json
 if(!$r.ok){throw ($r.error | ConvertTo-Json -Compress)}
 $r.data
}
$info=Invoke-OrbisImportStep system status @{}
if($info.access -ne 'research' -or $info.paused -or $info.background){throw 'Research access and an active map are required.'}
$resources=Invoke-OrbisImportStep system resources @{}
if($resources.free_bytes -lt 2*$MaxBytes+256MB){throw 'Insufficient storage for download and map copy. Reduce the budget or tile size.'}
$null=Invoke-OrbisImportStep map observe @{mode='map'}
$folder=[IO.Directory]::CreateDirectory((Join-Path $info.output_root 'incoming'))
if($folder.Attributes -band [IO.FileAttributes]::ReparsePoint){throw 'Unexpected staging folder'}
$path=Join-Path $folder.FullName $Filename
Add-Type -AssemblyName System.Net.Http
$handler=[Net.Http.HttpClientHandler]::new()
$handler.AllowAutoRedirect=$false
$client=[Net.Http.HttpClient]::new($handler)
$client.Timeout=[TimeSpan]::FromSeconds(60)
$created=$false
try{
 $response=$client.GetAsync($Source,[Net.Http.HttpCompletionOption]::ResponseHeadersRead).GetAwaiter().GetResult()
 if([int]$response.StatusCode -ne 200 -or $response.Content.Headers.ContentLength -gt $MaxBytes){throw 'Unexpected HTTP status or file size. Check the source product.'}
 $stream=$response.Content.ReadAsStreamAsync().GetAwaiter().GetResult()
 $dest=[IO.File]::Open($path,[IO.FileMode]::CreateNew,[IO.FileAccess]::Write,[IO.FileShare]::None)
 $created=$true
 try{
  $buffer=[byte[]]::new(262144)
  while($true){
   $cancel=[Threading.CancellationTokenSource]::new(60000)
   try{$n=$stream.ReadAsync($buffer,0,$buffer.Length,$cancel.Token).GetAwaiter().GetResult()}finally{$cancel.Dispose()}
   if(!$n){break}
   if($dest.Position+$n -gt $MaxBytes){throw 'Product exceeds the approved byte limit'}
   $dest.Write($buffer,0,$n)
  }
 }finally{$dest.Dispose();$stream.Dispose()}
 $hash=(Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant()
 if($PublisherSha256 -and $hash -ne $PublisherSha256){throw 'Publisher checksum mismatch'}
 $file=Invoke-OrbisImportStep raster ingest @{filename=$Filename;sha256=$hash;source=$Source.AbsoluteUri;authorize=$true}
 $null=Invoke-OrbisImportStep layer add @{path=$file.path;source_snapshot=$Snapshot;authorize=$true}
}finally{
 if($response){$response.Dispose()}
 $client.Dispose()
 if($created){Remove-Item -LiteralPath $path}
}
$ready=& $call map wait-ready @{} -Session $Session -Map $Map -Window $Window -Cli $Cli -Timeout 150 | ConvertFrom-Json
if(!$ready.ok){throw 'Layer submitted. Recheck the current map before proceeding.'}
[pscustomobject]@{file=$file;publisher_verified=[bool]$PublisherSha256;failed_layers=$ready.data.failed_layers;matches=@($ready.data.layers|Where-Object {$_.name -eq $Filename})}|ConvertTo-Json -Depth 7