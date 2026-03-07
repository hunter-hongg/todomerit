const { app, BrowserWindow } = require("electron");
const path = require("path");

app.whenReady().then(() => {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
  });
  if (process.env.NODE_ENV === "development") {
    // 开发环境：加载 Vite 开发服务器
    mainWindow.loadURL("http://localhost:5173");
  } else {
    // 生产环境：加载构建后的静态文件
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }
});
