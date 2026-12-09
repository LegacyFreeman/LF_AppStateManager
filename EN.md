[Русский](./README.md) | **English** | [简体中文](./ZH.md)

# LF AppStateManager

A **KernelSU** ecosystem module (compatible with **KernelSU-Next** and **BakaSU**) providing a clean WebUI to manage user and system app states, import/export disabled package lists, and perform quick actions on apps.

---

## Key Features

* **App State Management:** toggle user (`user`) and system (`system`) packages on or off with live counters and badge updates.
* **Search & Filtering:** search by app name or package name, switch between user and system apps, and filter by state (`All`, `Enabled`, `Disabled`).
* **App Bottom Sheet (Long Press):** inspect estimated app and data size, clear data, clear cache, uninstall user apps (`pm uninstall --user 0`), or force-stop system apps (`am force-stop`).
* **TXT Import & Export:** export and import disabled package lists via `/sdcard/Download/LF_ASM_disabled_apps.txt` with scope selection (`User` / `System`).
* **List Refresh:** pull-to-refresh gesture with an empty-state hint above the navigation bar when no packages are displayed.
* **Themes & Languages:** system, dark, and light theme support with accent adaptation, plus interface language switching (`System`, `Russian`, `English`, `Chinese`).

---

## Screenshots

> Screenshot placeholders — add your images and update the paths below.

| Apps View | Import / Export | Settings |
| :---: | :---: | :---: |
| ![Apps View](./screenshots/apps.png) | ![Import / Export](./screenshots/io.png) | ![Settings](./screenshots/settings.png) |

---

## Requirements & Installation

1. **KernelSU** or a compatible root manager with WebUI support.
2. Flash the module zip and launch its WebUI.
3. Optionally place translation dictionaries under `./lang/` (`ru.json`, `en.json`, `zh.json`).

---

## License

Specify your repository license here (for example, **GPL-3.0** or **MIT**) and include a `LICENSE` file in the project root.
