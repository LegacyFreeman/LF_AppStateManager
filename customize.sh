#!/system/bin/sh
ui_print "- Установка App State Manager..."
ui_print "- Настройка прав для WebUI..."
set_perm_recursive "$MODPATH/webroot" 0 0 0755 0644
ui_print "- Готово! Откройте интерфейс модуля в менеджере."
