const { app, BrowserWindow, ipcMain, nativeTheme } = require('electron');
const path = require('path');

let controlWin;
let overlayWin;

function createWindows() {
  controlWin = new BrowserWindow({
    width: 420,
    height: 560,
    minWidth: 380,
    minHeight: 480,
    show: true,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });
  controlWin.loadFile(path.join(__dirname, 'src', 'control.html'));

  overlayWin = new BrowserWindow({
    width: 360,
    height: 200,
    x: 40,
    y: 40,
    frame: false,
    transparent: true,
    resizable: true,
    focusable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    hasShadow: false,
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      backgroundThrottling: false
    }
  });

  overlayWin.loadFile(path.join(__dirname, 'src', 'overlay.html'));
  overlayWin.setIgnoreMouseEvents(true, { forward: true });

  ipcMain.on('timers:update', (_evt, timers) => {
    if (overlayWin && !overlayWin.isDestroyed()) {
      overlayWin.webContents.send('timers:render', timers);
    }
  });

  ipcMain.on('overlay:togglePassthrough', (_evt, enable) => {
    if (overlayWin && !overlayWin.isDestroyed()) {
      overlayWin.setIgnoreMouseEvents(enable, { forward: true });
    }
  });
}

app.whenReady().then(() => {
  nativeTheme.themeSource = 'light';
  createWindows();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindows();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
