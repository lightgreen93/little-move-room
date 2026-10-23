# 動動小屋

家庭與教室用的兒童室內運動網頁遊戲，正式網站第 7 版原始碼。

[開啟遊戲](https://little-move-room.exact-skink-0926.chatgpt.site/)

- 兩組共 48 種動作，包含活力運動與瑜伽伸展。
- 支援 1～3 顆骰子或 1～20 下數字模式；骰子模式由玩家自行數點數。
- 計次動作以兩張姿勢圖交替播放，可手動切圖；瑜伽使用 10～30 秒倒數。
- 使用 Huninn 粉圓體，設定與動作排除清單儲存在目前瀏覽器。
- 純 HTML、CSS 與 JavaScript，不需要建置步驟。

## 本機預覽

需要 Python 3。在專案資料夾執行：

```sh
python3 -m http.server 4173 --directory dist
```

開啟 http://127.0.0.1:4173/ 。請使用 HTTP 伺服器，直接雙擊 HTML 無法載入 JavaScript 模組。

## 檔案

- `dist/index.html`：首頁與遊戲介面
- `dist/style.css`：樣式與響應式排版
- `dist/app.js`：介面互動
- `dist/core.js`：設定與倒數邏輯
- `dist/movements.js`：動作與來源資料
- `dist/artwork.js`：圖片清單
- `dist/assets/`：網站使用的圖片及音效

## 測試

需要 Node.js，執行 `npm test`。

## 部署

將 `dist/` 設為發布目錄，不需要執行建置指令。字型由 Google Fonts 載入。

動作分組與隨機次數為遊戲設定，並非發展篩檢或個別運動處方。活動資料來源可在網站「設計依據與參考來源」查看。
