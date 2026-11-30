const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('mbox', {
  save: (name, data) => ipcRenderer.invoke('save-file', name, data),
  open: () => ipcRenderer.invoke('open-file')
});
