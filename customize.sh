#!/system/bin/sh

LANG_DIR="$MODPATH/webroot/lang"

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

ui_print "$(m "- Installing LF AppStateManager..." "- Установка LF AppStateManager..." "- 正在安装 LF AppStateManager...")"
ui_print "$(m "- Configuring WebUI permissions..." "- Настройка прав для WebUI..." "- 正在配置 WebUI 权限...")"
set_perm_recursive "$MODPATH/webroot" 0 0 0755 0644
ui_print "$(m "- Done! Module interface in the manager." "- Готово! Интерфейс модуля в менеджере." "- 完成！请在管理器中打开模块界面。")"
ui_print "$(m "- A reboot is required." "- Требуется перезагрузка." "- 需要重启设备。")"[cite: 3]
