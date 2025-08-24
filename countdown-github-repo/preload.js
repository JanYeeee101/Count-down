const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  sendTimers: (timers) => ipcRenderer.send('timers:update', timers),
  renderTimers: (cb) => ipcRenderer.on('timers:render', (_e, data) => cb(data)),
  togglePassthrough: (enable) => ipcRenderer.send('overlay:togglePassthrough', enable)
});
