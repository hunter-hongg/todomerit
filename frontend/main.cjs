const { app, BrowserWindow } = require("electron");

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
    const httpServer = require("http-server");
    const server = httpServer.createServer({ root: "./dist" });
    server.listen(3000);

    const win = new BrowserWindow({
      webPreferences: { nodeIntegration: false },
    });
    win.loadURL("http://localhost:3000"); // 而不是 loadFile()
  }
});
