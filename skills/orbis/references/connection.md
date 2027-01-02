# Connect to the intended instance

Requires the **desktop build with Orbis Bridge v1** and its adjacent orbis-cli.exe, available in public 0.4.10 and local 1.2.0. Keep the whole application directory together. The skill supplies no model, executable or runtime. If multiple installations run, set ORBIS_CLI to the trusted installed binary. Invoke scripts by absolute path if the working directory differs.

1. Call session list, check version and access. If empty, ask the user to start the compatible build under their own account. An unresponsive window may time out. Never inspect token files, impersonate users, automate consent or change security policy.
2. On multiple matches, use -Session on every command. Call system capabilities. Expect protocol_version 1.0. If incompatible, stop and obtain a compatible version. Match the advertised command, parameters and permission each time.
3. Check system status, window list, map list and map state. A window with no map is not a blank research area. If multiple maps match, ask which one or use the user-bound window. Pass -Window and -Map. To bind an authorized window use session attach -Window ID. To open a named saved workspace in Control mode use map open @{name='...'}.
4. The local desktop may default to Research for the signed-in account. The Agent menu in the main and Global view windows remembers user choices. Do not infer authorization for an action from that default. Off disallows observation. Observe permits reading, including local derived analyses. Control allows temporary changes. Research allows costly jobs and certain persisted outputs, requiring explicit user intent and authorize=$true. Explain data scope and estimated costs before long jobs. Never treat availability as authority. No outbound transfer of unpublished data. Ctrl+Alt+O opens the Orbis Agent menu. Ctrl+Alt+Space pauses. Stop on manual takeover. Background mode prohibits navigation.
5. Read ok, status, warnings, error and data. partial means inspect missing tiles/layers. When MAP_CHANGED, reread before any mutation. Never blindly retry writes. On USER_INTERACTING yield and observe again after the user finishes. Never toggle pause yourself. On timeout inspect task list, then task info @{id=$ticket}. Cancel your own job only. The helper waits unless -Async is used. For immediate job IDs use -Async. DryRun only checks dispatch gates. It cannot validate coverage or model readiness. Use a plan first.
6. At completion, only restore your display changes when the context is still yours. Use map restore if appropriate. Keep requested findings visible. Disconnect via session detach if asked. User disconnect revokes access.

PowerShell example in the skill directory

~~~powershell
$call = (Resolve-Path ./scripts/invoke-orbis.ps1).Path
$sessions = (& $call session list | ConvertFrom-Json).data
if (@($sessions).Count -ne 1) { throw 'Select one session' }
$sessionId = @($sessions)[0].session_id
$cap = & $call system capabilities -Session $sessionId | ConvertFrom-Json
if (!$cap.ok -or $cap.protocol_version -ne '1.0') { throw 'Check version' }
& $call window list -Session $sessionId
~~~
