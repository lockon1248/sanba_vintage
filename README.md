# 三八花兒｜商城 Demo

目前上線 Demo 的 Vue 3、TypeScript、Vite 版本。商品、分類、示意圖片和門市內容沿用原版。

## 本機開發

使用 `.nvmrc` 指定的 Node 版本。若使用 nvm，在專案根目錄執行：

```sh
nvm use
npm ci
npm run dev
```

本機網址預設為 `http://localhost:5173`。型別檢查用 `npm run typecheck`，正式建置用 `npm run build`。

## 專案結構

- `src/views/` 包含商品列表、詳情、購物車、瀏覽記錄、門市和商店資訊。
- `src/components/` 放商品卡和篩選欄位。
- `src/data/catalog.ts` 包含 Demo 商品資料與格式化函式。
- `src/composables/useShop.ts` 管理購物車和瀏覽記錄，使用瀏覽器 localStorage。
- `src/assets/` 包含商店圖片與共用樣式。

門市頁內嵌 Google 地圖，載入地圖需要網路。這份 Demo 使用本機商品資料與瀏覽器狀態。
