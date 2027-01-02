---
name: orbis
description: Connect to a running Orbis planetary GIS to inspect the user's current map or selection, navigate CTX and other planetary imagery, read DEM and feature data, run authorized GIS or model jobs, mark findings, and investigate planetary landforms, terrain, thermal inertia, multispectral imagery, missing data and literature. Use for Orbis, 全球查看, 撞击坑, 火星河谷 or 地貌 tasks involving a live Orbis map, including references like “这里”, “当前选区” or “把它圈出来”. Use only when the user wants to work with Orbis.
---

# Orbis

Work through the local CLI. The desktop app runs the bridge. It does not run an LLM. Keep source imagery, project locations and unpublished results local unless the user explicitly authorizes sharing them.

## Establish context

Read [connection and permissions](references/connection.md). From this skill directory, run in PowerShell

```powershell
$call = (Resolve-Path ./scripts/invoke-orbis.ps1).Path
& $call session list
& $call system capabilities
& $call window list
```

Use the actual capabilities for this session. See [command reference](references/cli-reference.md) for parameters. Select the session and window explicitly when ambiguous. If access is off, tell the user to choose a mode in the **Agent** menu. Never launch a hidden copy or grant yourself permission. Stop on pause, manual takeover or stale context.

## Observe before acting

Run `& $call map wait-ready` then `& $call map observe`. The helper waits for task results. Open the returned PNG with the available image viewing tool. If no image tool is available, distinguish metadata from visual evidence. Read [observation and multiscale navigation](references/observation.md) before interpreting landforms. Keep the returned map, window and snapshot IDs. Bind subsequent writes to the latest snapshot. If the user is working independently, use original-data windows and background surveys, without moving their map.

## Prioritize a target and talk on the map

After inspecting the current canvas, choose a visible centre of interest using the user’s selection, explicit target, missing detail and the hypothesis being tested. Use map prioritize with lon and lat to put its visible imagery tiles first without changing zoom. See [navigation](references/observation.md). Human interaction takes precedence during gestures.

If asked to comment on the map, use agent say. To accept a direct reply, set listen_seconds and immediately call agent reply with its ID, same window and a longer timeout. Treat the reply as user input, subject to existing permissions. Continue with a fresh observation. No reply means no consent. No background message subscription exists. Do not claim to mirror the the agent desktop chat.

## Hand over annotation

For “切到标注，我来画，标完你训练”, follow [human annotation handoff](references/models.md#human-annotation-handoff). Open the correct editor on an explicitly indexed project image. Wait for the human's Finish labels action. Never press it or simulate labels. Fresh validation and explicit training authorization must precede training.

## Proactive research

For open research questions, missing products, thermal inertia, relief, slope, multi-band analysis or unusual patterns, follow [scientific investigation](references/investigation.md). Inspect actual inputs, search primary studies, assess scale, test rival explanations, then offer a few falsifiable leads with locations, evidence and next checks. No network transfer of private data. Download public data and display a new layer only when requested.

## Investigate and return evidence

- For queries, raw data, DEMs and surveys read [planetary measurement](references/measurement.md). For model selection, inference, evaluation and drafts read [models](references/models.md).
- For literature, research gaps or scientific modeling read [research workflow](references/research.md). Use available browsing tools for current research. Verify primary sources and record contrary evidence.
- Prefer temporary marks for suggestions. Record layer, feature ID, evidence, uncertainty, alternatives and specific next checks. Confirm by observing the actual updated map. Never promote predictions to human truth.
- Report which areas and source resolutions were checked, methods, missing data, projection or model limitations, and local artifact paths. Restore temporary changes if requested. Do not claim exhaustive coverage without evidence.
