[Русский](./README.md) | **English** | [中文](./ZH.md)

# LF AppStateManager

**LF AppStateManager** is a module for the **KernelSU** ecosystem (compatible with **KernelSU-Next** and **BakaSU**) that provides a clean WebUI to manage user and system app states, import/export disabled package lists, and perform quick actions on apps.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Screenshots](#screenshots)
- [Requirements and Installation](#requirements-and-installation)
- [License](#license)

---

## Overview

The module deploys the web interface in `webroot/` with theme support, localization dictionaries, and the `customize.sh` installer script.

In the WebUI, you can toggle `user` and `system` package states, filter apps by name, package name, and status, open the long-press action sheet, and import or export disabled package lists as TXT.

---

## Key Features

- **App State Management**: toggle user (`user`) and system (`system`) packages on or off with live counters and badge updates.
- **Search and Filtering**:
  - search by app name or package name;
  - switch between user and system apps;
  - filter by state (`All`, `Enabled`, `Disabled`).
- **Long-Press Action Sheet**: inspect estimated app and data size, clear data, clear cache, uninstall user apps (`pm uninstall --user 0`), or force-stop system apps (`am force-stop`).
- **TXT Import and Export**: export and import disabled package lists via `/sdcard/Download/LF_ASM_disabled_apps.txt` with scope selection (`User` / `System`).
- **List Refresh and Empty State**: pull-to-refresh gesture with a clean text hint above the navigation bar when no packages are displayed.
- **WebUI (`index.html`, `app.js`, `style.css`)**:
  - tabs for apps, import/export, and settings;
  - system, dark, and light theme support with accent adaptation.
- **Multi-Language Support (`RU` / `EN` / `ZH`)**: localized installer output in `customize.sh`, automatic `description` updates in `module.prop`, and WebUI dictionaries (`webroot/lang/ru.json`, `webroot/lang/en.json`, `webroot/lang/zh.json`) with system locale detection and fallback to `en`.

---

## Screenshots

> Section UI and CLI screenshots later.

| Apps View | Import / Export | Settings |
|:---:|:---:|:---:|
| <img src="docs/screenshots/photo_2026-12-10_19-33-24.jpg" alt="Home" width="220" /> | <img src="docs/screenshots/photo_2026-12-10_19-33-34.jpg" alt="Export_import" width="220" /> | <img src="docs/screenshots/photo_2026-12-10_19-33-39.jpg" alt="Settings" width="220" /> |
---

## Requirements and Installation

### Requirements

- Root access and **KernelSU** (or a compatible module manager supporting `webroot` and `customize.sh`).
- Translation dictionaries in `webroot/lang/` (`ru.json`, `en.json`, `zh.json`).

### Installation

1. Download the **LF AppStateManager** module ZIP archive.
2. Flash the module in your module manager and wait for `customize.sh` to finish.
3. Reboot the device if required.
4. Open the module WebUI in the manager to manage apps.

---

## License

This project is licensed under the GNU General Public License v3.0 (GPL-3.0). See the [LICENSE](LICENSE) file for the full license text.
