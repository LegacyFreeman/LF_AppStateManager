#!/system/bin/sh

LANG_DIR="$MODPATH/webroot/lang"
PROP_FILE="$MODPATH/module.prop"

loc=$(settings get system system_locales 2>/dev/null)
[ -n "$loc" ] && [ "$loc" != "null" ] || loc=$(getprop persist.sys.locale)
[ -n "$loc" ] || loc=$(getprop ro.product.locale)

case "$loc" in
    ru*) LANG_UI=ru ;;
    zh*) LANG_UI=zh ;;
    *) LANG_UI=en ;;
esac

# Fallback на en, если для языка нет файла локализации
[ -f "$LANG_DIR/$LANG_UI.json" ] || LANG_UI=en

# m "English" "Russian" "Chinese (optional)"
m() {
    case "$LANG_UI" in
        ru) echo "$2" ;;
        zh) [ -n "$3" ] && echo "$3" || echo "$1" ;;
        *) echo "$1" ;;
    esac
}

DESC_EN="Manage user and system app states, TXT import/export, and quick actions via WebUI."
DESC_RU="Управление состоянием пользовательских и системных приложений, импорт/экспорт в TXT и быстрые действия через WebUI."
DESC_ZH="通过 WebUI 管理用户与系统应用状态、导入/导出 TXT 列表及执行快捷操作。"

DESC_VAL="$(m "$DESC_EN" "$DESC_RU" "$DESC_ZH")"

if [ -f "$PROP_FILE" ]; then
    tmp_prop="$MODPATH/module.prop.tmp"
    awk -v desc="$DESC_VAL" '
        BEGIN { updated = 0 }
        /^description=/ {
            print "description=" desc
            updated = 1
            next
        }
        { print }
        END {
            if (!updated) print "description=" desc
        }
    ' "$PROP_FILE" > "$tmp_prop" && mv "$tmp_prop" "$PROP_FILE"
    chmod 0644 "$PROP_FILE"
fi

ui_print "$(m "- Installing LF AppStateManager..." "- Установка LF AppStateManager..." "- 正在安装 LF AppStateManager...")"
ui_print "$(m "- Configuring WebUI permissions..." "- Настройка прав для WebUI..." "- 正在配置 WebUI 权限...")"
set_perm_recursive "$MODPATH/webroot" 0 0 0755 0644
ui_print "$(m "- Installation complete!" "- Установка завершена!" "- 安装完成！")"
ui_print "$(m "- App management will be available in WebUI." "- Управление приложениями будет доступно в WebUI." "- 应用管理将在 WebUI 中提供。")"
ui_print "$(m "- A reboot is required." "- Требуется перезагрузка." "- 需要重启设备。")"
