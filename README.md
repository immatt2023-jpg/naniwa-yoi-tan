# 浪華妖異譚 (Naniwa Yōi-tan)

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
