# 批次改檔名 Batch Renamer（macOS）

拖入檔案或資料夾，預覽縮圖、拖曳調整順序，用積木組出檔名結構（原檔名／文字／日期／序列），一鍵批次改名。

## 功能
- 縮圖預覽（RAW、HEIC 也可，使用 macOS 預覽引擎），點縮圖看大圖
- 拖曳調整順序；依檔名／日期排序、反轉
- 檔名結構：原檔名（大小寫）、文字、日期（拍攝日期 EXIF／修改日／今天，多種格式或自訂）、序列（起始、間隔、1–6 位數）
- 副檔名大小寫；第一張結果預覽；重複檔名即時標紅
- 直接改原檔名，或複製到新資料夾；設定自動記住

## 下載與安裝
到 [Releases](../../releases) 下載：Apple 晶片（M1 以上）選 `BatchRenamer-arm64.zip`，Intel 選 `BatchRenamer-x64.zip`。
解壓後拖進「應用程式」。首次開啟請對 App 按右鍵 → 打開；若仍被擋，到「系統設定 → 隱私權與安全性」按「仍要打開」。
（本 App 未經 Apple 公證，所以有此步驟。）

## 自行建置
```bash
npm install
npm start        # 開發執行
npm run build    # 打包 macOS App 到 dist/
```

## 授權
MIT
