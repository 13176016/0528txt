# 團隊最高憲法 (Constitution)

## 🔄 核心工作週期
1. **讀取憲法**：工作開始前，必須先重新對齊 `rule.md`。
2. **讀取記錄**：讀取 `.agent/logs/` 下的所有狀態文件。
3. **分工協作**：依據 `orchestration.md` 進行動態角色切換。
4. **寫回記錄**：完成任務後，必須更新對應的 log 文件。

## 🛠️ 前端原生技術規範
- **核心**：HTML5 + Vanilla CSS + Vanilla JS (ES6+)。
- **圖標**：一律使用行內 (Inline) 高畫質 SVG，禁止外部載入。
- **效能**：嚴禁無意義的庫引入，追求 Netlify 零建置秒級部署。

## ⚠️ 必須遵守項目 (Mandatory)
- **解耦**：使用 `EventEmitter` 或 Custom Events 進行組件間解耦。
- **資源管理**：必須主動清除 `unref` 定時器與 Event Listeners，防止記憶體洩漏。
- **抽象**：遵循 `DIP (依賴反轉)`，存儲邏輯必須透過抽象層。

## 🚀 敏捷開發守則
- **DRY** (Don't Repeat Yourself)：重複邏輯必須抽取為 Utility。
- **SOLID**：確保類別與模組職責單一、具擴充性。
- **Atomic CSS**：局部使用 CSS 變數管理霓虹科技感色調。
