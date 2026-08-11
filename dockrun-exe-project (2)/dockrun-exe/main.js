const { app, BrowserWindow, Notification } = require('electron');
const path = require('path');

// Expose desktop notifications the same way the browser Notification API works,
// so the low-stock / low-box reminders keep firing once this runs as a real .exe.
function createWindow () {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: 'DOCKRUN — Packing Station Control',
    backgroundColor: '#14140f',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
