# Orbis

Public product website, installers, updates and release notes. This repository does **not** contain the Orbis desktop application's source code.

[Orbis](https://github.com/Baozi-Pei/Orbis) is the main repository. Previous Workbench clients still use [POF-Releases](https://github.com/Baozi-Pei/POF-Releases) for release metadata and historical downloads.

## Website

Visit **https://baozi-pei.github.io/Orbis/** for the product website and online manual. The [current release](https://github.com/Baozi-Pei/Orbis/releases/latest) includes the Windows installer and SHA-256 checksum. The legacy channel keeps the 0.4.6 bridge installer available.

- Cinematic Mars imagery with original NASA credits and publication dates.
- Orbis annotation, training, detection and review examples.
- [Orbis Agent Skill](skills/) and [optional extensions](https://github.com/Baozi-Pei/Orbis/releases/tag/extensions-0.4.10).
- 南方科技大学 · 行星与人工智能实验室 / SUSTech · Planetary and Artificial Intelligence Lab.
- English / Chinese language switch with saved preference.
- Responsive layouts, keyboard navigation and reduced-motion support.
- Downloads use a verified same-origin `downloads.json` snapshot, refreshed from the latest stable GitHub Release when its API is reachable. Drafts, incomplete uploads and zero-byte files are not advertised. Primary links download the installer directly, including when JavaScript is disabled.
- Orbis 0.4.10 field guide in [English](manual/guide-en.html) and [Chinese](manual/guide-zh.html), including offline PDFs, the current extension manager and labeled earlier examples.
- Illustrated manuals in English and Chinese, online and in PDF.
- English and Chinese architecture descriptions and manuals cover the current ECHO segmentation core, optional measured DEM context and saved inference-scale recipes. See [the architecture content notes](docs/echo-architecture.md).

## Deploy to GitHub Pages

1. Push this repository to `main`.
2. In **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
3. Run **Actions → Publish Orbis website**, or push a commit to `main`.

The workflow tests release selection, stages only public website files and deploys to Pages. It does not upload the application source, test fixtures, local configuration or credentials.

## Publish an application version

Create a stable GitHub Release and attach the signed/verified Windows installer and, optionally, a portable ZIP. Recommended names:

- `Orbis-Setup.exe`
- `Orbis-0.4.9-portable.zip`

The website resolves the release's asset URLs automatically. Keep the original POF-Releases feed and installer at 0.4.6. Older clients can install that bridge version, then check for updates in Orbis. Only the Orbis repository needs new builds. The desktop updater requires a tag such as `v0.4.10`, a version newer than the installed application, and the SHA-256 digest supplied by GitHub for the fully uploaded asset. Keep downloads.json in sync with the published asset. If GitHub has not supplied the digest yet, the application postpones the update.

See [the release guide](docs/releasing.md) for the complete publishing checklist and the difference between application releases and website/manual updates.

## Local preview and checks

```shell
python -m http.server 4173
node --test release.test.mjs motion.test.mjs
```

Open `http://localhost:4173/`. A local HTTP server is required for browser ES modules.

`qa.cjs` is an optional Playwright browser check. Run `node qa.cjs` with Playwright installed. Set `POF_BROWSER_PATH` if necessary. Public deployments require no npm install or frontend build.

## Credits

See [image credits](credits.html), [design brief](docs/design-brief.md), [design system](docs/design-system.md) and [verification](docs/verification.md). NASA imagery is used with source attribution; its use does not imply NASA endorsement. Fonts and accompanying licenses are in `assets/`.

Orbis is developed by **南方科技大学行星与人工智能实验室**.
