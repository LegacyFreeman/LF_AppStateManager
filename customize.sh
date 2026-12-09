#!/system/bin/sh
ui_print "- Installing LF AppStateManager..."
ui_print "- Configuring WebUI permissions..."
set_perm_recursive "$MODPATH/webroot" 0 0 0755 0644
ui_print "- Done! Module interface in the manager."
ui_print "- A reboot is required."
