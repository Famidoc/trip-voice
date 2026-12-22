# 旅聲手札（TripVoice）部署與外部設定指南

本專案採用 **BYO-Key（Bring Your Own Key）公開架構**：
- 站長**不需要**在 Vercel 設定 `GEMINI_API_KEY` 或 `APP_PASSCODE`，也不會被網友消耗額度。
- 每位使用者可在「設定 → Gemini API Key」貼上自己於 [Google AI Studio](https://aistudio.google.com/apikey) 免費申請的 API Key（僅存於該使用者裝置瀏覽器 `localStorage`）。
- 預設 AI 模型為 `gemini-flash-latest`（自動指向最新穩定版 Flash，並可切換 `gemini-3.8-flash`、`gemini-3.5-flash`、`gemini-3.5-flash-lite`、`gemini-3.1-flash-lite` 或自訂模型 ID）；TTS 採用 `gemini-3.1-flash-tts`（自動備援 `gemini-3.8-flash-tts`），並提供「優先使用本機語音」省額度開關。

---

## 一、Firebase 設定（Google 登入＋跨裝置雲端同步）

本專案使用獨立 Firebase 專案與 `firestore.rules`（每位登入者僅能讀寫自己的 `users/{uid}/**` 資料）。

1. 前往 [Firebase Console](https://console.firebase.google.com/) 確認該專案已啟用 **Google** 登入（Build → Authentication → Sign-in method → Google）。
2. 在 **Authentication → Settings → Authorized domains** 新增你的 Vercel 正式網域（例如 `trip-voice.vercel.app`）。
3. 部署時只需填入以下 6 個公開 Firebase Web 設定環境變數：
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

---

## 二、本地開發指令

```bash
npm install
npm run dev       # 啟動本地開發伺服器 (http://localhost:5173)
npm test          # 執行 Vitest 單元測試
npm run build     # TypeScript 型別檢查 + Vite 生產建置 + PWA Service Worker
```
