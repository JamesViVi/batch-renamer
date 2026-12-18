const {app,BrowserWindow,ipcMain,dialog,nativeImage,nativeTheme}=require("electron");
function win(){const w=new BrowserWindow({width:1300,height:850,minWidth:900,minHeight:560,title:"批次改檔名",titleBarStyle:"hiddenInset",trafficLightPosition:{x:16,y:20},backgroundColor:nativeTheme.shouldUseDarkColors?"#1e1e1e":"#ffffff",webPreferences:{nodeIntegration:true,contextIsolation:false}});w.loadFile("index.html")}
app.whenReady().then(()=>{win();app.on("activate",()=>{if(!BrowserWindow.getAllWindows().length)win()})});
app.on("window-all-closed",()=>app.quit());
ipcMain.handle("pick",async(e,kind)=>{const r=await dialog.showOpenDialog(BrowserWindow.fromWebContents(e.sender),{properties:kind==="dir"?["openDirectory","createDirectory"]:["openFile","multiSelections"]});return r.canceled?[]:r.filePaths});
ipcMain.handle("thumb",async(e,p,w)=>{try{const img=await nativeImage.createThumbnailFromPath(p,{width:w,height:w});return "data:image/jpeg;base64,"+img.toJPEG(82).toString("base64")}catch(_){return null}});
