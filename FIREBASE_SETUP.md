# 旅聲手札（TripVoice）部署與外部金鑰設定指南

本專案預設支援**訪客本機模式**與**瀏覽器原生語音降級**，即使尚未填入下方金鑰也能完整瀏覽與練習 110 堂內建課本與 24 張離線急救卡。若要開啟「AI 即時多國語翻譯、拍菜單、發音評析、角色扮演與跨裝置雲端同步」，請依下列步驟設定。

---

## 一、Vercel Serverless API 設定（AI 引擎與親友通行碼）

1. 將專案推送至 GitHub 後，登入 [Vercel](https://vercel.com/) 並匯入儲存庫（Framework Preset 選 `Vite`）。
2. 前往 **Project Settings → Environment Variables**，新增以下兩個變數：
   - `GEMINI_API_KEY`：你的 Google AI Studio Gemini API Key。
   - `APP_PASSCODE`：自訂一組分享給旅伴／親友使用的簡易通行碼（例如 `trip2027`）。
3. 重新部署（Redeploy）即可生效。親友打開 App 後，只需在「設定 → AI 連線」輸入這組通行碼並點「測試連線」，即可免申請 Key 直接使用。

> 個人使用者也可在設定頁填入自己的 `Gemini API Key`（僅存於該裝置瀏覽器 `localStorage`，請求時透過 `X-Gemini-Key` 標頭直連代理，不消耗站長額度）。

---

## 二、Firebase 設定（Google 登入＋跨裝置雲端同步）

1. 前往 [Firebase Console](https://console.firebase.google.com/) 建立新專案。
2. 左側 **Build → Authentication → Sign-in method**，啟用 **Google** 登入。
3. 在 **Authentication → Settings → Authorized domains** 新增你的 Vercel 網域（例如 `trip-voice.vercel.app`）。
4. 左側 **Build → Firestore Database**，建立資料庫（Production Mode）。
5. 進入 **Firestore → Rules**，貼上本專案根目錄的 `firestore.rules` 內容並發布（確保每位使用者僅能讀寫自己的 `users/{uid}/**` 資料）。
6. 前往 **Project Settings → General → Your apps** 新增一個 Web App，複製設定值並填入 Vercel Environment Variables（或本地 `.env.local`）：
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
7. 重新部署即可啟用 Google 登入與 Firestore 離線快取同步。

---

## 三、本地開發指令

```bash
npm install
npm run dev       # 啟動本地開發伺服器 (http://localhost:5173)
npm test          # 執行 Vitest 單元測試
npm run build     # TypeScript 型別檢查 + Vite 生產建置 + PWA Service Worker
```
