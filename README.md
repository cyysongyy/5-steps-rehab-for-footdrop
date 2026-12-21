# 復健暖身訓練 (PWA)

單檔網頁 App，可安裝到手機主畫面並離線使用。

- 部署：GitHub Pages（Settings → Pages → Branch: main / root）
- 安裝：Android Chrome「安裝應用程式」；iOS Safari「分享 → 加入主畫面」
- 更新快取：修改 `sw.js` 的 `V` 版本字串
- 後續可用 Capacitor / Bubblewrap 包成 APK

## Android APK
GitHub → Actions → **Build Android APK** → Run workflow，完成後在該次執行頁面下方 Artifacts 下載 `rehab-debug-apk`，解壓得到 `app-debug.apk`，傳到手機安裝（需允許「安裝未知來源應用程式」）。
此為 debug 簽章版；上架 Google Play 需另做 release 簽章。
