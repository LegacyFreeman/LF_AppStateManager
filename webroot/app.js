const EXPORT_FILE_PATH = "/sdcard/Download/LF_ASM_disabled_apps.txt";
const GITHUB_URL = "https://github.com/LegacyFreeman";
const GITHUB_AVATAR_URL = "https://github.com/LegacyFreeman.png?size=200";
const AVATAR_CACHE_KEY = "ksu_github_avatar_data_url";
const TABS_ORDER = ["apps", "io", "settings"];
const SUPPORTED_LANGS = ["system", "ru", "en", "zh"];
const EXPLICIT_LANGS = ["ru", "en", "zh"];

const FALLBACK_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><rect width='24' height='24' rx='6' fill='#888' fill-opacity='0.22'/><circle cx='12' cy='12' r='5' fill='#888' fill-opacity='0.65'/></svg>"
  );

const iconCache = new Map();
const i18n = {};

const FALLBACK_I18N = {
  ru: {
    tab_apps: "LF AppStateManager",
    tab_io: "Импорт/Экспорт",
    tab_settings: "Настройки",
    nav_apps: "Приложения",
    nav_io: "Импорт/Экспорт",
    nav_settings: "Настройки",
    search_hint: "Поиск по имени или пакету...",
    type_user: "Пользовательские",
    type_system: "Системные",
    state_all: "Все",
    state_enabled: "Вкл.",
    state_disabled: "Выкл.",
    loading: "Загрузка пакетов...",
    ptr_pull: "Потяните для обновления",
    ptr_release: "Отпустите для обновления",
    ptr_refreshing: "Обновление...",
    stats_disabled_title: "Отключенные приложения",
    stat_user: "Пользовательских:",
    stat_system: "Системных:",
    stat_total: "Всего:",
    io_scope_title: "Выбор типов для импорта и экспорта",
    btn_export_txt: "Экспорт в TXT",
    btn_import_txt: "Импорт из TXT",
    io_file_hint: `Файл экспорта: ${EXPORT_FILE_PATH}`,
    msg_select_scope: "Выберите хотя бы один тип: Пользовательские или Системные",
    msg_exported: "Экспортировано в ",
    msg_imported: "Импортировано и отключено пакетов: ",
    msg_file_empty: "Файл пуст или не содержит подходящих пакетов",
    theme_title: "Тема оформления",
    theme_system: "Системная",
    theme_dark: "Темная",
    theme_light: "Светлая",
    lang_title: "Язык интерфейса",
    lang_system: "Системный",
    lang_ru: "Русский",
    lang_en: "English",
    lang_zh: "简体中文",
    author_bio:
      "Разработка кастомных ядер Linux/Android, модификация ROM и утилит для экосистемы KernelSU, настройка сетевой маршрутизации и инструментов автоматизации.",
    btn_open_github: "Открыть GitHub",
    module_version_prefix: "Версия модуля:",
    msg_enabled: "Включено: ",
    msg_disabled: "Выключено: ",
    msg_error: "Ошибка выполнения команды",
    size_calc: "Подсчет размера...",
    size_label: "Размер: ",
    act_clear_data: "Очистить данные",
    act_clear_cache: "Очистить кеш",
    act_uninstall: "Удалить приложение",
    act_force_stop: "Остановить приложение",
    done_clear_data: "Данные очищены",
    done_clear_cache: "Кеш очищен",
    done_uninstall: "Приложение удалено",
    done_force_stop: "Приложение остановлено"
  },
  en: {
    tab_apps: "LF AppStateManager",
    tab_io: "Import/Export",
    tab_settings: "Settings",
    nav_apps: "Apps",
    nav_io: "Import/Export",
    nav_settings: "Settings",
    search_hint: "Search by name or package...",
    type_user: "User",
    type_system: "System",
    state_all: "All",
    state_enabled: "Enabled",
    state_disabled: "Disabled",
    loading: "Loading packages...",
    ptr_pull: "Pull to refresh",
    ptr_release: "Release to refresh",
    ptr_refreshing: "Refreshing...",
    stats_disabled_title: "Disabled applications",
    stat_user: "User:",
    stat_system: "System:",
    stat_total: "Total:",
    io_scope_title: "Scope for import and export",
    btn_export_txt: "Export to TXT",
    btn_import_txt: "Import from TXT",
    io_file_hint: `Export file: ${EXPORT_FILE_PATH}`,
    msg_select_scope: "Select at least one type: User or System",
    msg_exported: "Exported to ",
    msg_imported: "Imported & disabled packages: ",
    msg_file_empty: "File is empty or has no matching packages",
    theme_title: "App Theme",
    theme_system: "System",
    theme_dark: "Dark",
    theme_light: "Light",
    lang_title: "Language",
    lang_system: "System",
    lang_ru: "Russian",
    lang_en: "English",
    lang_zh: "Chinese",
    author_bio:
      "Custom Linux/Android kernel development, ROM modification and utilities for the KernelSU ecosystem, network routing and automation tools.",
    btn_open_github: "Open GitHub",
    module_version_prefix: "Module version:",
    msg_enabled: "Enabled: ",
    msg_disabled: "Disabled: ",
    msg_error: "Command failed",
    size_calc: "Calculating size...",
    size_label: "Size: ",
    act_clear_data: "Clear data",
    act_clear_cache: "Clear cache",
    act_uninstall: "Uninstall app",
    act_force_stop: "Force stop",
    done_clear_data: "Data cleared",
    done_clear_cache: "Cache cleared",
    done_uninstall: "App uninstalled",
    done_force_stop: "App stopped"
  },
  zh: {
    tab_apps: "LF AppStateManager",
    tab_io: "导入/导出",
    tab_settings: "设置",
    nav_apps: "应用",
    nav_io: "导入/导出",
    nav_settings: "设置",
    search_hint: "按名称或包名搜索...",
    type_user: "用户应用",
    type_system: "系统应用",
    state_all: "全部",
    state_enabled: "已启用",
    state_disabled: "已停用",
    loading: "正在加载软件包...",
    ptr_pull: "下拉刷新",
    ptr_release: "松开刷新",
    ptr_refreshing: "正在刷新...",
    stats_disabled_title: "已停用的应用",
    stat_user: "用户应用：",
    stat_system: "系统应用：",
    stat_total: "总计：",
    io_scope_title: "选择导入和导出的应用类型",
    btn_export_txt: "导出为 TXT",
    btn_import_txt: "从 TXT 导入",
    io_file_hint: `导出文件：${EXPORT_FILE_PATH}`,
    msg_select_scope: "请至少选择一种类型：用户应用或系统应用",
    msg_exported: "已导出至 ",
    msg_imported: "已导入并停用软件包：",
    msg_file_empty: "文件为空或不包含匹配的应用包",
    theme_title: "应用主题",
    theme_system: "跟随系统",
    theme_dark: "深色",
    theme_light: "浅色",
    lang_title: "界面语言",
    lang_system: "跟随系统",
    lang_ru: "Русский",
    lang_en: "English",
    lang_zh: "简体中文",
    author_bio:
      "专注于 Linux/Android 自定义内核开发、ROM 修改与 KernelSU 生态工具，以及网络路由和自动化工具配置。",
    btn_open_github: "打开 GitHub",
    module_version_prefix: "模块版本：",
    msg_enabled: "已启用：",
    msg_disabled: "已停用：",
    msg_error: "命令执行失败",
    size_calc: "正在计算大小...",
    size_label: "大小：",
    act_clear_data: "清除数据",
    act_clear_cache: "清除缓存",
    act_uninstall: "卸载应用",
    act_force_stop: "强行停止",
    done_clear_data: "已清除数据",
    done_clear_cache: "已清除缓存",
    done_uninstall: "已卸载应用",
    done_force_stop: "已停止应用"
  }
};

function detectSystemLang() {
  const navLangs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || "ru"];
  for (const raw of navLangs) {
    const shortCode = String(raw || "").trim().toLowerCase().split(/[-_]/)[0];
    if (EXPLICIT_LANGS.includes(shortCode)) return shortCode;
  }
  return "ru";
}

function resolveLangPreference(raw) {
  const code = String(raw || "").trim().toLowerCase();
  return SUPPORTED_LANGS.includes(code) ? code : "system";
}

function resolveEffectiveLang(prefOrLang) {
  const pref = resolveLangPreference(prefOrLang);
  return pref === "system" ? detectSystemLang() : pref;
}

function getDict(langPref = state.lang) {
  const code = resolveEffectiveLang(langPref);
  return i18n[code] || FALLBACK_I18N[code] || FALLBACK_I18N.ru;
}

async function loadLangDict(langPref) {
  const code = resolveEffectiveLang(langPref);
  if (i18n[code]) return i18n[code];

  const base = FALLBACK_I18N[code] || FALLBACK_I18N.ru;
  try {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 800) : null;
    const res = await fetch(`./lang/${code}.json`, {
      cache: "no-store",
      signal: controller ? controller.signal : undefined
    });
    if (timer) clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const formatted = {};
    Object.entries(data || {}).forEach(([k, v]) => {
      formatted[k] = typeof v === "string" ? v.replaceAll("{path}", EXPORT_FILE_PATH) : v;
    });
    i18n[code] = { ...base, ...formatted };
    return i18n[code];
  } catch (_) {
    i18n[code] = base;
    return i18n[code];
  }
}

let state = {
  tab: "apps",
  appType: "user",
  statusFilter: "all",
  search: "",
  theme: localStorage.getItem("theme") || "system",
  lang: resolveLangPreference(localStorage.getItem("lang")),
  packages: [],
  selectedApp: null,
  disabledStats: { user: 0, system: 0, total: 0 }
};

function execShell(cmd) {
  return new Promise((resolve) => {
    if (typeof ksu === "undefined" || !ksu.exec) {
      resolve({ errno: 0, stdout: "", stderr: "" });
      return;
    }
    const cb = `cb_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    const timer = setTimeout(() => {
      delete window[cb];
      resolve({ errno: 1, stdout: "", stderr: "timeout" });
    }, 3000);
    window[cb] = (errno, stdout, stderr) => {
      clearTimeout(timer);
      delete window[cb];
      resolve({ errno, stdout: stdout || "", stderr: stderr || "" });
    };
    try {
      ksu.exec(cmd, "{}", cb);
    } catch (_) {
      clearTimeout(timer);
      delete window[cb];
      resolve({ errno: 1, stdout: "", stderr: "exec error" });
    }
  });
}

async function switchTab(targetTab, direction = null) {
  if (!TABS_ORDER.includes(targetTab)) return;
  const prevIndex = TABS_ORDER.indexOf(state.tab);
  const nextIndex = TABS_ORDER.indexOf(targetTab);
  if (prevIndex === nextIndex) return;

  state.tab = targetTab;

  document.querySelectorAll(".nav-item").forEach((n) => {
    n.classList.toggle("active", n.dataset.tab === targetTab);
  });

  const pill = document.getElementById("nav-active-pill");
  if (pill) {
    pill.style.transform = `translateX(${nextIndex * 100}%)`;
  }

  document.querySelectorAll(".view").forEach((v) => {
    v.classList.remove("active", "slide-from-left", "slide-from-right");
  });

  const targetView = document.getElementById(`view-${targetTab}`);
  if (targetView) {
    targetView.classList.add("active");
    const slideDir = direction || (nextIndex > prevIndex ? "right" : "left");
    targetView.classList.add(slideDir === "right" ? "slide-from-right" : "slide-from-left");
  }

  const searchBox = document.querySelector(".search-box");
  if (searchBox) {
    searchBox.style.display = targetTab === "apps" ? "block" : "none";
  }

  await applyLang(state.lang);

  if (targetTab === "io") {
    await refreshDisabledStats();
  }
}

function setupSwipeNavigation() {
  let startX = 0;
  let startY = 0;
  let tracking = false;

  document.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    if (document.getElementById("sheet-backdrop")?.classList.contains("open")) return;
    if (e.target.closest(".chips-row, .m3-switch, .bottom-nav, input")) return;

    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (!tracking || e.changedTouches.length !== 1) return;
    tracking = false;

    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;

    if (Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.45) return;

    const currentIndex = TABS_ORDER.indexOf(state.tab);
    if (dx < 0 && currentIndex < TABS_ORDER.length - 1) {
      switchTab(TABS_ORDER[currentIndex + 1], "right");
    } else if (dx > 0 && currentIndex > 0) {
      switchTab(TABS_ORDER[currentIndex - 1], "left");
    }
  }, { passive: true });

  document.addEventListener("touchcancel", () => {
    tracking = false;
  });
}

async function loadModuleVersion() {
  const versionEl = document.getElementById("module-version-value");
  if (!versionEl || typeof ksu === "undefined" || !ksu.exec) return;

  const cmd = `
    prop=""
    if [ -f "./module.prop" ]; then
      prop="./module.prop"
    elif [ -f "../module.prop" ]; then
      prop="../module.prop"
    else
      for f in /data/adb/modules/*/module.prop; do
        if [ -f "$f" ] && grep -qE '^id=(lf_asm|app_manager)$' "$f" 2>/dev/null; then
          prop="$f"
          break
        fi
      done
    fi
    [ -n "$prop" ] && grep -E '^(version|versionCode)=' "$prop"
  `;

  const res = await execShell(cmd);
  if (res.errno !== 0 || !res.stdout) return;

  let version = "";
  let versionCode = "";

  res.stdout.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("version=")) {
      version = trimmed.slice("version=".length).trim();
    } else if (trimmed.startsWith("versionCode=")) {
      versionCode = trimmed.slice("versionCode=".length).trim();
    }
  });

  if (version && versionCode) {
    versionEl.textContent = `${version} (${versionCode})`;
  } else if (version) {
    versionEl.textContent = version;
  }
}

async function loadGithubAvatar() {
  const imgEl = document.getElementById("author-avatar-img");
  if (!imgEl) return;

  const setAvatarSrc = (src) => {
    if (!src) return;
    imgEl.onload = () => {
      imgEl.classList.add("loaded");
    };
    imgEl.onerror = () => {
      imgEl.classList.remove("loaded");
    };
    imgEl.src = src;
  };

  const cached = localStorage.getItem(AVATAR_CACHE_KEY);
  if (cached && cached.startsWith("data:image/")) {
    setAvatarSrc(cached);
  }

  const directTry = new Image();
  directTry.crossOrigin = "anonymous";
  directTry.onload = () => {
    setAvatarSrc(GITHUB_AVATAR_URL);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 160;
      canvas.height = 160;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(directTry, 0, 0, 160, 160);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      localStorage.setItem(AVATAR_CACHE_KEY, dataUrl);
    } catch (_) {}
  };
  directTry.onerror = async () => {
    if (typeof ksu !== "undefined" && ksu.exec) {
      const cmd = `
        tmp="/data/local/tmp/gh_avatar_$$.jpg"
        if command -v curl >/dev/null 2>&1; then
          curl -fsSL -m 8 "${GITHUB_AVATAR_URL}" -o "$tmp"
        elif command -v wget >/dev/null 2>&1; then
          wget -q -T 8 -O "$tmp" "${GITHUB_AVATAR_URL}"
        fi
        if [ -s "$tmp" ]; then
          base64 "$tmp" | tr -d '\\n'
          rm -f "$tmp"
        else
          rm -f "$tmp"
          exit 1
        fi
      `;
      const res = await execShell(cmd);
      const b64 = (res.stdout || "").trim();
      if (res.errno === 0 && b64.length > 100) {
        const dataUrl = `data:image/jpeg;base64,${b64}`;
        setAvatarSrc(dataUrl);
        try {
          localStorage.setItem(AVATAR_CACHE_KEY, dataUrl);
        } catch (_) {}
      }
    }
  };
  directTry.src = GITHUB_AVATAR_URL;
}

async function detectSystemAccent() {
  const rootStyle = getComputedStyle(document.documentElement);
  const candidateVars = [
    "--md-sys-color-primary",
    "--monet-accent-primary",
    "--system-accent1-500",
    "--accent-color"
  ];

  for (const varName of candidateVars) {
    const val = rootStyle.getPropertyValue(varName).trim();
    if (val && !val.startsWith("hsl(var(--accent-hue)")) {
      const hsl = parseColorToHsl(val);
      if (hsl) {
        applyAccentHsl(hsl.h, hsl.s);
        return;
      }
    }
  }

  const samplePkgs = ["com.android.settings", "com.android.systemui"];
  for (const pkg of samplePkgs) {
    const hsl = await sampleColorFromIcon(`ksu://icon/${pkg}`);
    if (hsl) {
      applyAccentHsl(hsl.h, hsl.s);
      return;
    }
  }
}

function applyAccentHsl(h, s) {
  const clampedHue = Math.round(((h % 360) + 360) % 360);
  const clampedSat = Math.max(38, Math.min(82, Math.round(s)));
  document.documentElement.style.setProperty("--accent-hue", String(clampedHue));
  document.documentElement.style.setProperty("--accent-sat", `${clampedSat}%`);
}

function parseColorToHsl(colorStr) {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#000000";
  ctx.fillStyle = colorStr;
  const resolved = ctx.fillStyle;
  if (!resolved || resolved === "#000000") return null;
  return rgbStringToHsl(resolved);
}

function sampleColorFromIcon(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timer = setTimeout(() => resolve(null), 900);

    img.onload = () => {
      clearTimeout(timer);
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 24;
        canvas.height = 24;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;

        let best = null;
        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3];
          if (a < 180) continue;
          const hsl = rgbToHsl(data[i], data[i + 1], data[i + 2]);
          if (hsl.s < 28 || hsl.l < 18 || hsl.l > 85) continue;
          const score = hsl.s * (1 - Math.abs(hsl.l - 50) / 50);
          if (!best || score > best.score) {
            best = { h: hsl.h, s: hsl.s, score };
          }
        }
        resolve(best ? { h: best.h, s: best.s } : null);
      } catch (_) {
        resolve(null);
      }
    };

    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };

    img.src = src;
  });
}

function rgbStringToHsl(rgbStr) {
  if (rgbStr.startsWith("#")) {
    const hex = rgbStr.length === 4
      ? "#" + rgbStr[1] + rgbStr[1] + rgbStr[2] + rgbStr[2] + rgbStr[3] + rgbStr[3]
      : rgbStr;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return rgbToHsl(r, g, b);
  }
  const match = rgbStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!match) return null;
  return rgbToHsl(Number(match[1]), Number(match[2]), Number(match[3]));
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h *= 60;
  }

  return { h, s: s * 100, l: l * 100 };
}

function normalizeIconSrc(raw) {
  if (!raw || typeof raw !== "string") return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("data:image/") || trimmed.startsWith("ksu://") || trimmed.startsWith("http")) {
    return trimmed;
  }
  return `data:image/png;base64,${trimmed}`;
}

function extractIconsMap(parsed) {
  const map = {};
  if (!parsed) return map;

  if (Array.isArray(parsed)) {
    parsed.forEach((item) => {
      if (!item) return;
      const pkg = item.packageName || item.pkg || item.package;
      const rawIcon = item.icon || item.base64 || item.data;
      const src = normalizeIconSrc(rawIcon);
      if (pkg && src) map[pkg] = src;
    });
  } else if (typeof parsed === "object") {
    Object.entries(parsed).forEach(([pkg, val]) => {
      const src = typeof val === "string" ? val : (val && (val.icon || val.base64));
      const norm = normalizeIconSrc(src);
      if (pkg && norm) map[pkg] = norm;
    });
  }
  return map;
}

async function fetchIconsForPackages(pkgNames) {
  const result = {};
  const missing = [];

  pkgNames.forEach((pkg) => {
    if (iconCache.has(pkg)) {
      result[pkg] = iconCache.get(pkg);
    } else {
      missing.push(pkg);
    }
  });

  if (missing.length === 0) return result;

  if (typeof ksu !== "undefined" && typeof ksu.getPackagesIcons === "function") {
    const chunkSize = 25;
    for (let i = 0; i < missing.length; i += chunkSize) {
      const slice = missing.slice(i, i + chunkSize);
      try {
        let raw = ksu.getPackagesIcons(JSON.stringify(slice), 96);
        if (!raw) raw = ksu.getPackagesIcons(JSON.stringify(slice));
        const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
        const chunkMap = extractIconsMap(parsed);
        Object.entries(chunkMap).forEach(([pkg, src]) => {
          result[pkg] = src;
          iconCache.set(pkg, src);
        });
      } catch (_) {}
      await new Promise((r) => setTimeout(r, 0));
    }
  }

  missing.forEach((pkg) => {
    if (!result[pkg]) {
      result[pkg] = `ksu://icon/${pkg}`;
    }
  });

  return result;
}

async function getDisabledPackagesSet() {
  const disabledSet = new Set();
  const res = await execShell("pm list packages -d --user 0 2>/dev/null || pm list packages -d 2>/dev/null");
  if (res.errno === 0 && res.stdout) {
    res.stdout
      .split(/\r?\n/)
      .map((line) => line.replace(/^package:/, "").trim())
      .filter(Boolean)
      .forEach((pkg) => disabledSet.add(pkg));
  }
  return disabledSet;
}

function resolveEnabledState(pkg, info, disabledSet) {
  if (disabledSet.has(pkg)) return false;
  if (typeof info.enabled === "boolean") return info.enabled;
  if (typeof info.isEnabled === "boolean") return info.isEnabled;
  return true;
}

async function loadPackages(isSilentRefresh = false) {
  const loader = document.getElementById("loader");
  const listEl = document.getElementById("app-list");

  if (!isSilentRefresh) {
    loader?.classList.remove("hidden");
    if (listEl) listEl.innerHTML = "";
  }

  await new Promise((r) => setTimeout(r, 20));

  let pkgNames = [];
  try {
    const disabledSet = await getDisabledPackagesSet();
    const effectiveLang = resolveEffectiveLang(state.lang);

    if (typeof ksu !== "undefined" && typeof ksu.listPackages === "function") {
      const rawList = ksu.listPackages(state.appType);
      const parsedList = typeof rawList === "string" ? JSON.parse(rawList || "[]") : rawList;
      pkgNames = Array.isArray(parsedList) ? parsedList : [];

      if (!pkgNames.length) {
        state.packages = [];
      } else {
        let infoList = [];
        if (typeof ksu.getPackagesInfo === "function") {
          try {
            const infoRaw = ksu.getPackagesInfo(JSON.stringify(pkgNames));
            const parsedInfo = typeof infoRaw === "string" ? JSON.parse(infoRaw || "[]") : infoRaw;
            if (Array.isArray(parsedInfo)) infoList = parsedInfo;
          } catch (_) {}
        }

        const infoMap = {};
        infoList.forEach((item) => {
          if (item && item.packageName) infoMap[item.packageName] = item;
        });

        state.packages = pkgNames
          .map((pkg) => {
            const info = infoMap[pkg] || {};
            return {
              packageName: pkg,
              appLabel: info.appLabel || pkg,
              isEnabled: resolveEnabledState(pkg, info, disabledSet),
              icon: iconCache.get(pkg) || `ksu://icon/${pkg}`
            };
          })
          .sort((a, b) => a.appLabel.localeCompare(b.appLabel, effectiveLang));
      }
    } else {
      state.packages = [
        { packageName: "org.telegram.messenger", appLabel: "Telegram", isEnabled: true, icon: FALLBACK_ICON },
        { packageName: "com.android.settings", appLabel: "Settings", isEnabled: true, icon: FALLBACK_ICON },
        { packageName: "com.example.disabled", appLabel: "Disabled App", isEnabled: !disabledSet.has("com.example.disabled"), icon: FALLBACK_ICON }
      ];
    }
  } catch (e) {
    console.error("loadPackages error:", e);
    state.packages = [];
  } finally {
    loader?.classList.add("hidden");
    renderList();
    refreshDisabledStats().catch(() => {});
  }

  if (pkgNames.length > 0) {
    fetchIconsForPackages(pkgNames)
      .then((iconsMap) => {
        let changed = false;
        state.packages.forEach((app) => {
          if (iconsMap[app.packageName] && app.icon !== iconsMap[app.packageName]) {
            app.icon = iconsMap[app.packageName];
            changed = true;
          }
        });
        if (changed && state.tab === "apps") {
          renderList();
        }
      })
      .catch(() => {});
  }
}

async function getDisabledByType() {
  const disabledSet = await getDisabledPackagesSet();
  let userPkgs = [];
  let systemPkgs = [];

  if (typeof ksu !== "undefined" && typeof ksu.listPackages === "function") {
    try {
      const uRaw = ksu.listPackages("user");
      const sRaw = ksu.listPackages("system");
      userPkgs = Array.isArray(uRaw) ? uRaw : JSON.parse(uRaw || "[]");
      systemPkgs = Array.isArray(sRaw) ? sRaw : JSON.parse(sRaw || "[]");
    } catch (_) {}
  } else {
    userPkgs = ["com.example.disabled"];
    systemPkgs = ["com.android.partnerbrowsercustomizations"];
  }

  const disabledUser = userPkgs.filter((p) => disabledSet.has(p));
  const disabledSystem = systemPkgs.filter((p) => disabledSet.has(p));

  return {
    user: disabledUser,
    system: disabledSystem,
    total: disabledUser.length + disabledSystem.length
  };
}

function updateNavBadge(total) {
  const badgeEl = document.getElementById("nav-io-badge");
  if (!badgeEl) return;
  if (total > 0) {
    badgeEl.textContent = total > 99 ? "99+" : String(total);
    badgeEl.classList.remove("hidden");
  } else {
    badgeEl.classList.add("hidden");
  }
}

async function refreshDisabledStats() {
  const data = await getDisabledByType();
  state.disabledStats = {
    user: data.user.length,
    system: data.system.length,
    total: data.total
  };
  const uEl = document.getElementById("stat-disabled-user");
  const sEl = document.getElementById("stat-disabled-system");
  const tEl = document.getElementById("stat-disabled-total");
  if (uEl) uEl.textContent = String(state.disabledStats.user);
  if (sEl) sEl.textContent = String(state.disabledStats.system);
  if (tEl) tEl.textContent = String(state.disabledStats.total);
  updateNavBadge(state.disabledStats.total);
  return data;
}

function getSelectedIoScope() {
  const includeUser = Boolean(document.getElementById("io-check-user")?.checked);
  const includeSystem = Boolean(document.getElementById("io-check-system")?.checked);
  return { includeUser, includeSystem };
}

async function exportDisabledToTxt() {
  const dict = getDict();
  const { includeUser, includeSystem } = getSelectedIoScope();

  if (!includeUser && !includeSystem) {
    showSnackbar(dict.msg_select_scope);
    return;
  }

  const data = await getDisabledByType();
  const lines = [];

  if (includeUser) {
    lines.push("[USER]");
    data.user.forEach((pkg) => lines.push(pkg));
    lines.push("");
  }

  if (includeSystem) {
    lines.push("[SYSTEM]");
    data.system.forEach((pkg) => lines.push(pkg));
    lines.push("");
  }

  const content = lines.join("\n").trim() + "\n";
  localStorage.setItem("ksu_last_export_txt", content);

  if (typeof ksu !== "undefined" && ksu.exec) {
    const b64 = btoa(unescape(encodeURIComponent(content)));
    const cmd = `mkdir -p /sdcard/Download && printf '%s' '${b64}' | base64 -d > "${EXPORT_FILE_PATH}"`;
    const res = await execShell(cmd);
    if (res.errno !== 0) {
      showSnackbar(dict.msg_error);
      return;
    }
  } else {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ksu_disabled_apps.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  showSnackbar(`${dict.msg_exported}${EXPORT_FILE_PATH}`);
}

async function applyImportedTxt(rawText) {
  const dict = getDict();
  const { includeUser, includeSystem } = getSelectedIoScope();

  if (!includeUser && !includeSystem) {
    showSnackbar(dict.msg_select_scope);
    return;
  }

  let systemSet = new Set();
  if (typeof ksu !== "undefined" && typeof ksu.listPackages === "function") {
    try {
      const rawSys = ksu.listPackages("system");
      const sysArr = Array.isArray(rawSys) ? rawSys : JSON.parse(rawSys || "[]");
      systemSet = new Set(sysArr);
    } catch (_) {}
  }

  let currentSection = null;
  const targets = [];

  rawText.split(/\r?\n/).forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) return;

    if (/^\[USER\]$/i.test(line)) {
      currentSection = "user";
      return;
    }
    if (/^\[SYSTEM\]$/i.test(line)) {
      currentSection = "system";
      return;
    }

    let pkgType = currentSection;
    let pkgName = line;

    if (/^(user|system):/i.test(line)) {
      const parts = line.split(":");
      pkgType = parts[0].toLowerCase();
      pkgName = parts.slice(1).join(":").trim();
    }

    if (!pkgName || !/^[a-zA-Z0-9._-]+$/.test(pkgName)) return;

    if (!pkgType) {
      pkgType = systemSet.has(pkgName) ? "system" : "user";
    }

    if (pkgType === "user" && includeUser) targets.push(pkgName);
    else if (pkgType === "system" && includeSystem) targets.push(pkgName);
  });

  const uniqueTargets = Array.from(new Set(targets));
  if (uniqueTargets.length === 0) {
    showSnackbar(dict.msg_file_empty);
    return;
  }

  let applied = 0;
  for (const pkg of uniqueTargets) {
    const res = await execShell(`pm disable-user --user 0 ${pkg}`);
    if (res.errno === 0) applied++;
  }

  await refreshDisabledStats();
  if (state.packages.length > 0) {
    await loadPackages(true);
  }

  showSnackbar(`${dict.msg_imported}${applied}`);
}

function setupImportExport() {
  const fileInput = document.getElementById("import-file-input");

  document.getElementById("btn-export-txt")?.addEventListener("click", exportDisabledToTxt);

  document.getElementById("btn-import-txt")?.addEventListener("click", async () => {
    const dict = getDict();
    const { includeUser, includeSystem } = getSelectedIoScope();
    if (!includeUser && !includeSystem) {
      showSnackbar(dict.msg_select_scope);
      return;
    }

    if (typeof ksu !== "undefined" && ksu.exec) {
      const res = await execShell(`cat "${EXPORT_FILE_PATH}" 2>/dev/null`);
      if (res.errno === 0 && res.stdout && res.stdout.trim()) {
        await applyImportedTxt(res.stdout);
        return;
      }
    }
    if (fileInput) {
      fileInput.value = "";
      fileInput.click();
    }
  });

  fileInput?.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const text = await file.text();
    await applyImportedTxt(text);
  });
}

function setupAuthorCard() {
  const btn = document.getElementById("btn-open-github");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    if (typeof ksu !== "undefined" && ksu.exec) {
      await execShell(`am start -a android.intent.action.VIEW -d "${GITHUB_URL}" >/dev/null 2>&1 || true`);
    } else {
      window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
    }
  });
}

function updateChipCounts(appsPool) {
  const dict = getDict();
  const totalCount = appsPool.length;
  const enabledCount = appsPool.filter((a) => a.isEnabled).length;
  const disabledCount = appsPool.filter((a) => !a.isEnabled).length;

  const countsMap = {
    all: `${dict.state_all} - ${totalCount}`,
    enabled: `${dict.state_enabled} - ${enabledCount}`,
    disabled: `${dict.state_disabled} - ${disabledCount}`
  };

  document.querySelectorAll(".chip").forEach((chip) => {
    const s = chip.dataset.state;
    const labelEl = chip.querySelector(".chip-label");
    if (labelEl && countsMap[s]) {
      labelEl.textContent = countsMap[s];
    }
  });
}

function renderList() {
  const listEl = document.getElementById("app-list");
  if (!listEl) return;

  const query = state.search.toLowerCase().trim();

  const searchFiltered = state.packages.filter((app) => {
    if (!query) return true;
    return (
      app.appLabel.toLowerCase().includes(query) ||
      app.packageName.toLowerCase().includes(query)
    );
  });

  updateChipCounts(searchFiltered);

  const filtered = searchFiltered.filter((app) => {
    if (state.statusFilter === "enabled" && !app.isEnabled) return false;
    if (state.statusFilter === "disabled" && app.isEnabled) return false;
    return true;
  });

  listEl.innerHTML = "";
  const fragment = document.createDocumentFragment();

  filtered.forEach((app) => {
    const card = document.createElement("div");
    card.className = "app-card";

    card.innerHTML = `
      <img class="app-icon" src="${app.icon || FALLBACK_ICON}" alt="" />
      <div class="app-meta">
        <div class="app-name">${escapeHtml(app.appLabel)}</div>
        <div class="app-pkg">${escapeHtml(app.packageName)}</div>
      </div>
      <label class="m3-switch">
        <input type="checkbox" ${app.isEnabled ? "checked" : ""} />
        <span class="m3-slider"></span>
      </label>
    `;

    const imgEl = card.querySelector(".app-icon");
    imgEl.addEventListener("error", () => {
      if (imgEl.src !== FALLBACK_ICON) {
        imgEl.src = FALLBACK_ICON;
      }
    });

    const switchLabel = card.querySelector(".m3-switch");
    const checkbox = card.querySelector("input");

    switchLabel.addEventListener("pointerdown", (e) => e.stopPropagation());
    switchLabel.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });

    checkbox.addEventListener("change", async (e) => {
      const targetState = e.target.checked;
      const cmd = targetState
        ? `pm enable ${app.packageName}`
        : `pm disable-user --user 0 ${app.packageName}`;

      const res = await execShell(cmd);
      if (res.errno === 0) {
        app.isEnabled = targetState;
        const dict = getDict();
        showSnackbar((targetState ? dict.msg_enabled : dict.msg_disabled) + app.appLabel);
        renderList();
        refreshDisabledStats();
      } else {
        e.target.checked = !targetState;
        showSnackbar(getDict().msg_error);
      }
    });

    let pressTimer = null;
    let startX = 0;
    let startY = 0;
    let longPressTriggered = false;

    const onPressStart = (x, y) => {
      longPressTriggered = false;
      startX = x;
      startY = y;
      card.classList.add("pressing");
      pressTimer = setTimeout(() => {
        longPressTriggered = true;
        card.classList.remove("pressing");
        openAppSheet(app);
      }, 500);
    };

    const onPressMove = (x, y) => {
      if (Math.hypot(x - startX, y - startY) > 12) {
        clearTimeout(pressTimer);
        card.classList.remove("pressing");
      }
    };

    const onPressEnd = () => {
      clearTimeout(pressTimer);
      card.classList.remove("pressing");
    };

    card.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        onPressStart(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    card.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1) {
        onPressMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    card.addEventListener("touchend", onPressEnd);
    card.addEventListener("touchcancel", onPressEnd);

    card.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      if (!longPressTriggered) openAppSheet(app);
    });

    fragment.appendChild(card);
  });

  listEl.appendChild(fragment);
}

async function openAppSheet(app) {
  state.selectedApp = app;
  const dict = getDict();

  const backdrop = document.getElementById("sheet-backdrop");
  const iconEl = document.getElementById("sheet-icon");
  const nameEl = document.getElementById("sheet-app-name");
  const pkgEl = document.getElementById("sheet-pkg");
  const sizeEl = document.getElementById("sheet-size");
  const actionsEl = document.getElementById("sheet-actions");

  iconEl.src = app.icon || FALLBACK_ICON;
  iconEl.onerror = () => { iconEl.src = FALLBACK_ICON; };
  nameEl.textContent = app.appLabel;
  pkgEl.textContent = app.packageName;
  sizeEl.textContent = dict.size_calc;

  actionsEl.innerHTML = "";

  const addActionBtn = (label, danger, handler) => {
    const btn = document.createElement("button");
    btn.className = `sheet-btn${danger ? " danger" : ""}`;
    btn.textContent = label;
    btn.addEventListener("click", async () => {
      closeAppSheet();
      await handler();
    });
    actionsEl.appendChild(btn);
  };

  addActionBtn(dict.act_clear_data, false, async () => {
    const res = await execShell(`pm clear ${app.packageName}`);
    showSnackbar(res.errno === 0 ? `${dict.done_clear_data}: ${app.appLabel}` : dict.msg_error);
  });

  addActionBtn(dict.act_clear_cache, false, async () => {
    const cmd = `rm -rf /data/data/${app.packageName}/cache/* /data/data/${app.packageName}/code_cache/* /data/user_de/0/${app.packageName}/cache/* /data/user_de/0/${app.packageName}/code_cache/* 2>/dev/null; exit 0`;
    const res = await execShell(cmd);
    showSnackbar(res.errno === 0 ? `${dict.done_clear_cache}: ${app.appLabel}` : dict.msg_error);
  });

  if (state.appType === "user") {
    addActionBtn(dict.act_uninstall, true, async () => {
      const res = await execShell(`pm uninstall --user 0 ${app.packageName}`);
      if (res.errno === 0) {
        state.packages = state.packages.filter((p) => p.packageName !== app.packageName);
        renderList();
        refreshDisabledStats();
        showSnackbar(`${dict.done_uninstall}: ${app.appLabel}`);
      } else {
        showSnackbar(dict.msg_error);
      }
    });
  } else {
    addActionBtn(dict.act_force_stop, true, async () => {
      const res = await execShell(`am force-stop ${app.packageName}`);
      showSnackbar(res.errno === 0 ? `${dict.done_force_stop}: ${app.appLabel}` : dict.msg_error);
    });
  }

  backdrop.classList.add("open");

  const sizeCmd = `
    apk=$(pm path ${app.packageName} 2>/dev/null | sed 's/^package://' | tr '\\n' ' ');
    s1=$(du -sk $apk 2>/dev/null | awk '{sum+=$1} END {print sum+0}');
    s2=$(du -sk /data/data/${app.packageName} /data/user_de/0/${app.packageName} 2>/dev/null | awk '{sum+=$1} END {print sum+0}');
    echo $((s1 + s2))
  `;
  const sizeRes = await execShell(sizeCmd);
  if (state.selectedApp && state.selectedApp.packageName === app.packageName) {
    const kb = parseInt((sizeRes.stdout || "").trim(), 10);
    sizeEl.textContent = Number.isFinite(kb) && kb > 0
      ? `${dict.size_label}${formatKb(kb)}`
      : `${dict.size_label}—`;
  }
}

function closeAppSheet() {
  document.getElementById("sheet-backdrop")?.classList.remove("open");
  state.selectedApp = null;
}

function formatKb(kb) {
  if (kb < 1024) return `${kb} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

function setupPullToRefresh() {
  const ptr = document.getElementById("ptr-indicator");
  const ptrText = document.getElementById("ptr-text");
  if (!ptr || !ptrText) return;

  let startY = 0;
  let pulling = false;
  let isRefreshing = false;

  document.addEventListener("touchstart", (e) => {
    if (state.tab !== "apps" || isRefreshing || window.scrollY > 0 || e.touches.length !== 1) return;
    startY = e.touches[0].clientY;
    pulling = true;
    ptr.classList.add("dragging");
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!pulling || isRefreshing || e.touches.length !== 1) return;
    const dy = e.touches[0].clientY - startY;
    if (dy > 0 && window.scrollY <= 0) {
      const height = Math.min(dy * 0.45, 76);
      ptr.style.height = `${height}px`;
      const dict = getDict();
      ptrText.textContent = height >= 54 ? dict.ptr_release : dict.ptr_pull;
    } else {
      ptr.style.height = "0px";
    }
  }, { passive: true });

  const finishPull = async () => {
    if (!pulling) return;
    pulling = false;
    ptr.classList.remove("dragging");
    const currentHeight = parseFloat(ptr.style.height) || 0;

    if (currentHeight >= 54 && !isRefreshing) {
      isRefreshing = true;
      ptr.classList.add("refreshing");
      ptr.style.height = "52px";
      ptrText.textContent = getDict().ptr_refreshing;
      await loadPackages(true);
      isRefreshing = false;
      ptr.classList.remove("refreshing");
    }
    ptr.style.height = "0px";
  };

  document.addEventListener("touchend", finishPull);
  document.addEventListener("touchcancel", finishPull);
}

function applyTheme(theme) {
  state.theme = theme;
  localStorage.setItem("theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll("#theme-selector .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeVal === theme);
  });
  detectSystemAccent().catch(() => {});
}

async function applyLang(langPref) {
  const pref = resolveLangPreference(langPref);
  const effectiveCode = resolveEffectiveLang(pref);
  state.lang = pref;
  localStorage.setItem("lang", pref);
  document.documentElement.setAttribute("lang", effectiveCode);

  const dict = await loadLangDict(pref);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  const titleMap = {
    apps: dict.tab_apps,
    io: dict.tab_io,
    settings: dict.tab_settings
  };
  const headerEl = document.getElementById("header-title");
  if (headerEl) {
    headerEl.textContent = titleMap[state.tab] || dict.tab_apps;
  }

  document.querySelectorAll("#lang-selector .lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.langVal === pref);
  });

  renderList();
}

function showSnackbar(text) {
  const sb = document.getElementById("snackbar");
  if (!sb) return;
  sb.textContent = text;
  sb.classList.add("show");
  clearTimeout(sb._timer);
  sb._timer = setTimeout(() => sb.classList.remove("show"), 2200);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

document.addEventListener("DOMContentLoaded", async () => {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  document.querySelectorAll("#view-apps .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.appType === btn.dataset.type) return;
      state.appType = btn.dataset.type;
      document.querySelectorAll("#view-apps .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      loadPackages();
    });
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.statusFilter = chip.dataset.state;
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderList();
    });
  });

  document.getElementById("search-input")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderList();
  });

  document.getElementById("sheet-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "sheet-backdrop") closeAppSheet();
  });

  document.querySelectorAll("#theme-selector .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeVal));
  });

  document.querySelectorAll("#lang-selector .lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.langVal));
    btn.classList.toggle("active", btn.dataset.langVal === state.lang);
  });

  setupImportExport();
  setupAuthorCard();
  setupPullToRefresh();
  setupSwipeNavigation();
  applyTheme(state.theme);
  await applyLang(state.lang);
  loadModuleVersion().catch(() => {});
  loadGithubAvatar().catch(() => {});
  await loadPackages();
});
