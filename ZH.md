[Русский](./README.md) | [English](./EN.md) | **中文**

# LF AppStateManager

**LF AppStateManager** 是面向 **KernelSU** 生态（兼容 **KernelSU-Next** 与 **BakaSU**）的模块，提供直观的 WebUI 用于管理用户与系统应用状态、批量导入/导出已停用应用列表以及执行快捷操作.

---

## 目录

- [简介](#简介)
- [功能特性](#功能特性)
- [界面截图](#界面截图)
- [环境要求与安装](#环境要求与安装)
- [许可证](#许可证)

---

## 简介

模块会在 `webroot/` 中部署网页界面，并提供主题切换、多语言词典以及安装脚本 `customize.sh`.

在 WebUI 中，你可以快速切换 `user` 与 `system` 应用状态，按应用名称、包名和状态筛选，通过长按打开操作面板，并将已停用应用列表导入或导出为 TXT.

---

## 功能特性

- **应用状态管理**：快速启用或停用用户应用（`user`）与系统应用（`system`），并实时更新统计计数与角标.
- **搜索与筛选**：
  - 支持按应用名称或包名搜索；
  - 切换用户/系统应用类型；
  - 按状态筛选（`全部`、`已启用`、`已停用`）[cite: 4, 15].
- **长按操作面板**：查看应用与数据估算大小、清除数据、清除缓存、卸载用户应用（`pm uninstall --user 0`）或强行停止系统应用（`am force-stop`).
- **TXT 导入与导出**：支持将已停用包名列表导入或导出至 `/sdcard/Download/LF_ASM_disabled_apps.txt`，并可选择作用范围（`用户应用` / `系统应用`).
- **列表刷新与空状态提示**：支持下拉刷新，并在列表为空时于导航栏上方显示简洁提示文字.
- **WebUI（`index.html`、`app.js`、`style.css`）**：
  - 提供应用列表、导入/导出与设置标签页；
  - 支持跟随系统、深色与浅色主题及强调色适配.
- **多语言支持（`RU` / `EN` / `ZH`）**：本地化 `customize.sh` 安装输出、自动更新 `module.prop` 中的 `description`，并提供 WebUI 词典（`webroot/lang/ru.json`、`webroot/lang/en.json`、`webroot/lang/zh.json`），支持自动识别系统语言并在缺失时回退到 `en`.

---

## 界面截图

> 界面和命令输出的屏幕截图部分。

- *应用列表* — `[待添加截图]`
- *导入 / 导出（`LF_ASM_disabled_apps.txt`）* — `[待添加截图]`
- *设置（主题、语言、作者卡片）* — `[待添加截图]`

---

| 应用列表 | 导入 / 导出（`LF_ASM_disabled_apps.txt`） | 设置（主题、语言、作者卡片）|
|:---:|:---:|:---:|
| ![Home](docs/screenshots/photo_2026-12-10_08-28-18.jpg) | ![Export_import](docs/screenshots/photo_2026-12-10_08-28-15.jpg) | ![Settings](docs/screenshots/photo_2026-12-10_08-28-12.jpg)
---

## 环境要求与安装

### 环境要求

- Root 权限与 **KernelSU**（或支持 `webroot` 与 `customize.sh` 的兼容模块管理器）.
- 位于 `webroot/lang/` 目录的翻译词典（`ru.json`、`en.json`、`zh.json`）.

### 安装步骤

1. 下载 **LF AppStateManager** 模块 ZIP 压缩包。
2. 在模块管理器中刷入模块并等待 `customize.sh` 执行完成.
3. 如有需要请重启设备.
4. 在管理器中打开模块 WebUI 即可管理应用.

---

## 许可证

请在此填写仓库所使用的开源协议（例如 **MIT** 或 **GPL-3.0**），并在项目根目录中添加 [LICENSE](LICENSE) 文件.
