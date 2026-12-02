; Autostart at Windows login, using the same registry value name as electron/main.cjs (AUTOSTART_NAME).
!macro customInstall
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "AyoMemilih" '"$INSTDIR\${APP_EXECUTABLE_FILENAME}"'
!macroend

!macro customUnInstall
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "AyoMemilih"
!macroend
