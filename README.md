# 卅九殘刃 (Naniwa Yōi-tan)

單檔 HTML5 像素風江戶 RPG(大阪城、3 職業、轉職/流派/附魔/祖靈/副本、坐騎、劍技特效)。

## 在 GitHub Pages 遊玩
1. 建立新 repo,把本資料夾所有檔案上傳(`index.html` 必須在根目錄)。
2. Settings → Pages → Source 選 `main` / root。
3. 開啟 `https://<你的帳號>.github.io/<repo>/`。

也可直接雙擊 `index.html` 本機遊玩。

## 說明
- 帳號與存檔存在瀏覽器 localStorage(同一瀏覽器有效),換裝置請用選單的「匯出存檔/匯入存檔」。
- 連線合作:使用 PeerJS(WebRTC)點對點連線,需能連到 unpkg.com 與 PeerJS 公共配對伺服器(0.peerjs.com)。一人按「開創世界」取得代碼,朋友輸入代碼加入;第一個進入的人當中繼主機,主機離開時其他人會自動接手。少數嚴格 NAT 網路可能連不上。連線層程式在 `src/netshim.js`(已內嵌於 index.html)。
- 操作:WASD 移動、J 攻擊、1–4 技能、Shift 閃避、F 祖靈、E 互動、R 上馬。
- `src/` 為原始碼,`bash src/build.sh` 可重新組合(需 Node 做語法檢查);build.sh 輸出 `naniwa2.html`。

## 手機全螢幕遊玩
- **Android(Chrome)**:開啟網頁後點選單「全螢幕」;或瀏覽器選單「加入主畫面 / 安裝應用程式」,之後從主畫面圖示開啟即為無網址列的橫向全螢幕。
- **iPhone(Safari)**:iPhone 瀏覽器不支援網頁全螢幕。請按下方「分享」→「加入主畫面」,從主畫面圖示開啟,就不會有上下網址列與工具列。
- 全螢幕需要 `manifest.webmanifest`、`sw.js` 與 `icon*.png` 和 `index.html` 放在同一個資料夾(本壓縮檔已附)。

## 公告與公頻聊天
- **自己發公告**:編輯同資料夾的 `announce.json`(陣列,最新的放最上面;`d` 日期、`t` 標題、`b` 內文,換行用 `\n`),上傳後玩家下次開啟就會看到,並在選單出現紅點。
- **公頻聊天**:選單「公頻」或電腦按 T。所有同時在線的玩家共用一個頻道,訊息不會保存,離線期間的訊息看不到。
