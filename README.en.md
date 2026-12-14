# Remove Preview Badge

![dsh-no-preview-badge](https://raw.githubusercontent.com/apanzinc/dsh-no-preview-badge/main/banner.png)

[![npm version](https://img.shields.io/npm/v/dsh-no-preview-badge)](https://www.npmjs.com/package/dsh-no-preview-badge) [![License](https://img.shields.io/npm/l/dsh-no-preview-badge)](https://www.npmjs.com/package/dsh-no-preview-badge) [![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/apanzinc/dsh-no-preview-badge) [![dsh.so risk](https://cdn.dsh.so/badge/dsh-no-preview-badge.svg)](https://www.dsh.so/artifact/dsh-no-preview-badge/?ref=badge)

> Language: [中文](README.md) ｜ **English**

Hides the "Preview" badge next to the logo on the DSH (DeepSeek Harness) home screen. Zero dependencies; uninstalling restores everything to normal.

## Features

- Hides the "Preview" badge next to the home-screen logo
- Compatible with DeepSeek's recent 0.3.x changes: the badge logic moved into `dsh-client-ui-conversation`

## How it works (v2)

To keep up with the official changes, v2 uses several layers of fallback instead of a single CSS rule:

1. **CSS first**: injected into `<head>` early to prevent the badge from flashing on load.
2. **No full class name**: matches only `[class*="previewBadge"]`, ignoring the build-time hash prefix (e.g. `pXSMma_`).
3. **Text fallback**: if the class name changes semantically, short labels whose text is exactly "预览版 / Preview" are still detected.
4. **Dynamic rendering**: a `MutationObserver` watches for nodes inserted asynchronously by React and hides them immediately.
5. **Clean unload**: removing the plugin removes the injected style and markers, restoring the page.

> Note: the official "Preview Notice" welcome dialog only appears on first launch, before the plugin is installed, so this plugin does not handle it.

## Installation

```bash
npm install dsh-no-preview-badge
```

Or from source: clone this repo and install it the way you normally install local DSH plugins (DSH reads the `dsh` field in `package.json` and merges `cordis.patch.yml`). Refresh the page to take effect. Uninstall to restore.

## Files

| File | Purpose |
| --- | --- |
| `client.js` | Client script: style injection, text fallback, MutationObserver |
| `index.js` | Host-side entry (no-op) |
| `cordis.patch.yml` | DSH config patch: registers the plugin |
| `locale/` | Plugin name and description (zh / en) |
| `icon.svg` | Plugin icon |

`README.md`, `README.en.md`, `LICENSE`, `banner.png`, `icon.png`, `screenshot-1.png`, `screenshots.json` are repository files and are not bundled with the plugin.

## Attribution

This project welcomes adoption and integration by a wide range of sites, and gratefully acknowledges the recognition it receives. When recommending this project or producing derivative works, please credit the original author.

> Note: the above attribution request is an author's recommendation and a community convention, not a mandatory clause of the MIT license. The MIT license only requires that the copyright notice and permission notice be retained in all copies or substantial portions (see [LICENSE](LICENSE)), and permits modification, redistribution, and commercial use. Crediting the original author is a gesture of respect for their work and is hereby encouraged.

## License

[MIT](LICENSE) © 2026 apanzinc
