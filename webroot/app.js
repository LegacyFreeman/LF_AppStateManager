const EXPORT_FILE_PATH = "/sdcard/Download/LF_ASM_disabled_apps.txt";
const GITHUB_URL = "https://github.com/LegacyFreeman";
const GITHUB_AVATAR_URL = "https://github.com/LegacyFreeman.png?size=200";
const AVATAR_CACHE_KEY = "ksu_github_avatar_data_url";
const TABS_ORDER = ["apps", "io", "settings"];
const SUPPORTED_LANGS = ["ru", "en", "zh"];

const FALLBACK_ICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><rect width='24' height='24' rx='6' fill='#888' fill-opacity='0.22'/><circle cx='12' cy='12' r='5' fill='#888' fill-opacity='0.65'/></svg>"
  );

const iconCache = new Map();
const i18nCache = new Map();

function normalizeLang(rawLang) {
  const clean = (rawLang || "").trim().toLowerCase();
  return SUPPORTED_LANGS.includes(clean) ? clean : "ru";
}

let state = {
  tab: "apps",
  appType: "user",
  statusFilter: "all",
  search: "",
  theme: localStorage.getItem("theme") || "system",
  lang: normalizeLang(localStorage.getItem("lang")),
  packages: [],
  selectedApp: null,
  disabledStats: { user: 0, system: 0, total: 0 }
};

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let snackbarTimer = null;
function showSnackbar(message) {
  const el = document.getElementById("snackbar");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(snackbarTimer);
  snackbarTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2600);
}

function getDict() {
  return i18nCache.get(state.lang) || i18nCache.get("ru") || {};
}

async function loadLangDict(lang) {
  const targetLang = normalizeLang(lang);
  if (i18nCache.has(targetLang)) {
    return i18nCache.get(targetLang);
  }

  try {
    const resp = await fetch(`./lang/${targetLang}.json`, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const parsed = await resp.json();
    const resolved = {};
    Object.entries(parsed || {}).forEach(([k, v]) => {
      resolved[k] = typeof v === "string" ? v.replaceAll("{path}", EXPORT_FILE_PATH) : v;
    });
    i18nCache.set(targetLang, resolved);
    return resolved;
  } catch (err) {
    console.warn(`Failed to load lang/${targetLang}.json:`, err);
    if (targetLang !== "ru") {
      return loadLangDict("ru");
    }
    const fallback = {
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
      lang_ru: "Русский",
      lang_en: "English",
      lang_zh: "Китайский",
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
    };
    i18nCache.set("ru", fallback);
    return fallback;
  }
}

async function applyLang(lang, shouldRefreshList = false) {
  const resolvedLang = normalizeLang(lang);
  const dict = await loadLangDict(resolvedLang);

  state.lang = resolvedLang;
  localStorage.setItem("lang", resolvedLang);
  document.documentElement.lang = resolvedLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) {
      el.placeholder = dict[key];
    }
  });

  const headerTitle = document.getElementById("header-title");
  if (headerTitle) {
    const tabKey = `tab_${state.tab}`;
    if (dict[tabKey] !== undefined) {
      headerTitle.textContent = dict[tabKey];
    }
  }

  document.querySelectorAll("#lang-selector .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.langVal === resolvedLang);
  });

  if (shouldRefreshList && state.packages.length > 0) {
    renderList();
  }
}

function applyTheme(theme) {
  const validThemes = ["system", "dark", "light"];
  const targetTheme = validThemes.includes(theme) ? theme : "system";
  state.theme = targetTheme;
  localStorage.setItem("theme", targetTheme);

  const root = document.documentElement;
  if (targetTheme === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", targetTheme);
  }

  document.querySelectorAll("#theme-selector .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeVal === targetTheme);
  });
}

function execShell(cmd) {
  return new Promise((resolve) => {
    if (typeof ksu === "undefined" || !ksu.exec) {
      resolve({ errno: 0, stdout: "", stderr: "" });
      return;
    }
    const cb = `cb_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    window[cb] = (errno, stdout, stderr) => {
      delete window[cb];
      resolve({ errno, stdout: stdout || "", stderr: stderr || "" });
    };
    try {
      ksu.exec(cmd, "{}", cb);
    } catch (_) {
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

  await applyLang(state.lang, false);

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
      } catch (_) {
        for (const pkg of slice) {
          try {
            const singleRaw = ksu.getPackagesIcons(JSON.stringify([pkg]), 96);
            const singleParsed = typeof singleRaw === "string" ? JSON.parse(singleRaw) : singleRaw;
            const singleMap = extractIconsMap(singleParsed);
            if (singleMap[pkg]) {
              result[pkg] = singleMap[pkg];
              iconCache.set(pkg, singleMap[pkg]);
            }
          } catch (_) {}
        }
      }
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

  await new Promise((r) => setTimeout(r, 30));

  try {
    const disabledSet = await getDisabledPackagesSet();

    if (typeof ksu !== "undefined" && typeof ksu.listPackages === "function") {
      const rawList = ksu.listPackages(state.appType);
      const pkgNames = JSON.parse(rawList || "[]");

      if (!pkgNames.length) {
        state.packages = [];
      } else {
        let infoList = [];
        if (typeof ksu.getPackagesInfo === "function") {
          const infoRaw = ksu.getPackagesInfo(JSON.stringify(pkgNames));
          infoList = JSON.parse(infoRaw || "[]");
        }

        const infoMap = {};
        if (Array.isArray(infoList)) {
          infoList.forEach((item) => {
            if (item && item.packageName) infoMap[item.packageName] = item;
          });
        }

        const iconsMap = await fetchIconsForPackages(pkgNames);

        state.packages = pkgNames
          .map((pkg) => {
            const info = infoMap[pkg] || {};
            return {
              packageName: pkg,
              appLabel: info.appLabel || pkg,
              isEnabled: resolveEnabledState(pkg, info, disabledSet),
              icon: iconsMap[pkg] || FALLBACK_ICON
            };
          })
          .sort((a, b) => a.appLabel.localeCompare(b.appLabel, state.lang));
      }
    } else {
      state.packages = [
        { packageName: "org.telegram.messenger", appLabel: "Telegram", isEnabled: true, icon: FALLBACK_ICON },
        { packageName: "com.android.settings", appLabel: "Settings", isEnabled: true, icon: FALLBACK_ICON },
        { packageName: "com.example.disabled", appLabel: "Disabled App", isEnabled: !disabledSet.has("com.example.disabled"), icon: FALLBACK_ICON }
      ];
    }
  } catch (e) {
    console.error(e);
    state.packages = [];
  }

  loader?.classList.add("hidden");
  renderList();
  refreshDisabledStats();
}

async function getDisabledByType() {
  const disabledSet = await getDisabledPackagesSet();
  let userPkgs = [];
  let systemPkgs = [];

  if (typeof ksu !== "undefined" && typeof ksu.listPackages === "function") {
    try {
      userPkgs = JSON.parse(ksu.listPackages("user") || "[]");
      systemPkgs = JSON.parse(ksu.listPackages("system") || "[]");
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
  const elUser = document.getElementById("stat-disabled-user");
  const elSystem = document.getElementById("stat-disabled-system");
  const elTotal = document.getElementById("stat-disabled-total");
  if (elUser) elUser.textContent = String(state.disabledStats.user);
  if (elSystem) elSystem.textContent = String(state.disabledStats.system);
  if (elTotal) elTotal.textContent = String(state.disabledStats.total);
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
      const sysArr = JSON.parse(ksu.listPackages("system") || "[]");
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

function closeAppSheet() {
  const backdrop = document.getElementById("sheet-backdrop");
  if (backdrop) {
    backdrop.classList.remove("open");
  }
  state.selectedApp = null;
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

  if (!backdrop || !actionsEl) return;

  if (iconEl) {
    iconEl.src = app.icon || FALLBACK_ICON;
    iconEl.onerror = () => { iconEl.src = FALLBACK_ICON; };
  }
  if (nameEl) nameEl.textContent = app.appLabel;
  if (pkgEl) pkgEl.textContent = app.packageName;
  if (sizeEl) sizeEl.textContent = dict.size_calc;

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
    showSnackbar(res.errno === 0 ? dict.done_clear_data : dict.msg_error);
  });

  addActionBtn(dict.act_clear_cache, false, async () => {
    const res = await execShell(`pm trim-caches 1G ${app.packageName} >/dev/null 2>&1 || true`);
    showSnackbar(res.errno === 0 ? dict.done_clear_cache : dict.msg_error);
  });

  addActionBtn(dict.act_force_stop, false, async () => {
    const res = await execShell(`am force-stop ${app.packageName}`);
    showSnackbar(res.errno === 0 ? dict.done_force_stop : dict.msg_error);
  });

  addActionBtn(dict.act_uninstall, true, async () => {
    const res = await execShell(`pm uninstall --user 0 ${app.packageName}`);
    if (res.errno === 0) {
      showSnackbar(dict.done_uninstall);
      await loadPackages(true);
    } else {
      showSnackbar(dict.msg_error);
    }
  });

  backdrop.classList.add("open");

  if (sizeEl && typeof ksu !== "undefined" && ksu.exec) {
    const res = await execShell(`du -sh /data/data/${app.packageName} /data/user/0/${app.packageName} 2>/dev/null | head -n1 | cut -f1`);
    const sizeText = (res.stdout || "").trim();
    if (res.errno === 0 && sizeText) {
      sizeEl.textContent = `${dict.size_label}${sizeText}`;
    } else {
      sizeEl.textContent = "";
    }
  } else if (sizeEl) {
    sizeEl.textContent = "";
  }
}

function setupControls() {
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      switchTab(item.dataset.tab);
    });
  });

  document.querySelectorAll(".type-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextType = btn.dataset.type;
      if (!nextType || state.appType === nextType) return;
      state.appType = nextType;
      document.querySelectorAll(".type-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.type === nextType);
      });
      loadPackages(false);
    });
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const nextState = chip.dataset.state;
      if (!nextState) return;
      state.statusFilter = nextState;
      document.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.state === nextState);
      });
      renderList();
    });
  });

  const searchInput = document.getElementById("search-input");
  searchInput?.addEventListener("input", (e) => {
    state.search = e.target.value || "";
    renderList();
  });

  document.querySelectorAll("#theme-selector .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.themeVal);
    });
  });

  document.querySelectorAll("#lang-selector .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.dataset.langVal, true);
    });
  });

  const backdrop = document.getElementById("sheet-backdrop");
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) {
      closeAppSheet();
    }
  });
}

window.addEventListener("DOMContentLoaded", async () => {
  applyTheme(state.theme);
  await applyLang(state.lang, false);
  setupControls();
  setupImportExport();
  setupAuthorCard();
  setupSwipeNavigation();
  await detectSystemAccent();
  await loadModuleVersion();
  loadGithubAvatar();
  await loadPackages(false);
});
