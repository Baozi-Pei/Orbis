# Orbis Agent Skill

[简体中文](README.md) · [Download the Skill](https://github.com/Baozi-Pei/Orbis/raw/refs/heads/main/skills/orbis-skill.zip) · [Orbis for Windows](https://github.com/Baozi-Pei/Orbis/releases/latest) · [Interactive tutorial](https://baozi-pei.github.io/Orbis/manual/guide-en.html#practice)

The **Planetary and Artificial Intelligence Lab at Southern University of Science and Technology (SUSTech)** develops Orbis and its companion Agent Skill. Orbis is a Windows application for mapping planetary landforms. The Skill teaches a compatible agent how to use the local Orbis CLI to inspect your current map, outline a feature, measure a profile or start a training run with your permission.

## Try a research question

Open a Mars image and a matching digital elevation model (DEM). Select a mesa on the map and ask your agent the following question.

> $orbis Which side of this mesa is steeper? Check the selection and coverage of the image and DEM. Trace the visible rim with a temporary outline. Compare west–east profiles across the north, centre and south of the mesa. Explain the evidence, uncertainties and alternative interpretations. Do not write to the project.

[![Mars CTX imagery draped over an enhanced elevation model](../assets/mesa-drape.webp)](https://baozi-pei.github.io/Orbis/?lang=en#skill)

[Explore the example](https://baozi-pei.github.io/Orbis/?lang=en#skill) to switch profiles and read elevations. The 3D view uses a model-estimated super-resolved DEM with 3× vertical exaggeration. The slopes use the original DEM. The outline comes from an existing annotation.

## How it helps

| Task | What the agent can do | What you decide |
| --- | --- | --- |
| Survey a region | Check layer coverage, read source imagery and flag sites for inspection | Whether image quality and geological context are suitable |
| Build a dataset | Sketch candidate boundaries, open an image and wait for your labels | Correct outlines, confirm labels and approve training |
| Analyse relief | Check alignment and compare gradients, relief and feature locations | Choose a scale and reference surface, assess uncertainty |
| Investigate origins | Compare thermal inertia, spectral bands and published work to identify competing explanations | Decide what evidence could distinguish those explanations |

## Install

1. Install [Orbis 0.4.10 or a compatible later build](https://github.com/Baozi-Pei/Orbis/releases/latest) on Windows. Look for `orbis-cli.exe` in the application directory and the Agent menu in Orbis.
2. Download [orbis-skill.zip](https://github.com/Baozi-Pei/Orbis/raw/refs/heads/main/skills/orbis-skill.zip). Extract the entire `orbis` folder into your agent’s skills directory. For Codex, the entry file normally sits at `%USERPROFILE%\.codex\skills\orbis\SKILL.md`. Back up any existing copy outside the skills directory first.
3. Restart the client or start a fresh session. Open a map in Global View. Try `$orbis Check the connection in read-only mode. Report the map name, planetary body and visible layers.`
4. If you have several installations, set `ORBIS_CLI` to the full path of the intended `orbis-cli.exe`. The Skill download excludes the desktop application, models and extensions.

**Permissions** — Research mode is on by default in 0.4.10. Local processes under your Windows account can access the connection. On shared computers, select read-only mode or disconnect in the Agent menu. Ctrl+Alt+Space pauses or resumes access. Ctrl+Alt+O opens the menu. Check your lab’s data-sharing rules before using an external agent.

## Features

- **Map inspection** — Navigate, prioritise local imagery and draw temporary polygons, lines or circles. Clear marks and restore the view. [Observation guide](orbis/references/observation.md)
- **Terrain analysis** — Read profiles and elevations, check pixel size, data gaps and coordinate systems. Plan coverage, time and storage for larger studies. [Measurement guide](orbis/references/measurement.md)
- **Annotation and training** — Open a specific image. After you save and confirm completion, the agent can check the dataset. Training requires explicit approval. Closing the window or timing out does not trigger a run. [Handoff guide](orbis/references/models.md)
- **Literature and data** — An agent with web access can find papers, identify missing observations and, with permission, download compatible public GeoTIFFs and add them as layers. Optional association analysis requires Python 3. [Investigation guide](orbis/references/investigation.md)

## Limitations and roadmap

Check the source imagery, actual location and valid pixels before interpreting results. With 0.4.10, specify the target longitude and latitude for multiscale observations and check each layer’s mask. A single valid point cannot establish coverage across a whole area. Review predictions manually. Correlation alone cannot establish a geological origin.

Current priorities include accurate targeting, render verification and a clearer record of measurement inputs. Future work includes reproducing analyses across regions, resuming long jobs and comparing evidence from multiple sources.

[Command index](orbis/references/cli-reference.md) · [Protocol](orbis/references/protocol.json) · [Skill entry point](orbis/SKILL.md)

## Copy this prompt to your agent to install the Skill

```text
Install the Orbis Agent Skill from the Planetary and Artificial Intelligence Lab at SUSTech on this Windows computer.
Use only the orbis directory or orbis-skill.zip from https://github.com/Baozi-Pei/Orbis/tree/main/skills.
Confirm this client supports skills and locate its skills directory. Inspect the download. Install only the orbis folder.
Back up an existing version outside the skills directory and report its location. Leave other skills untouched.
Check for orbis/SKILL.md, references and scripts. Check whether Orbis and orbis-cli.exe are installed.
If the app is missing, give me the official download link. If running and accessible, do a read-only session check without moving the map.
Do not upload research data, change permissions, download models or start training.
Report the install path, verification results and how to begin.
```
