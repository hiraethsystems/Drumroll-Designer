const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require('electron');
const path = require('path');
const fs = require('fs/promises');

app.setName('Drumroll Designer');
// Quietens the harmless Vulkan warning Chromium prints on Wayland desktops
app.commandLine.appendSwitch('disable-features', 'Vulkan');
if (!app.requestSingleInstanceLock()) app.quit();

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 960, minWidth: 380, minHeight: 500,
    title: 'Drumroll Designer',
    backgroundColor: '#efe3c9',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true
    }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // Open any outside links in the normal browser, never inside the app
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) { e.preventDefault(); shell.openExternal(url); } });
}

ipcMain.handle('save-file', async (_e, name, data) => {
  const r = await dialog.showSaveDialog(win, {
    title: 'Save drumroll', defaultPath: path.join(app.getPath('documents'), name),
    filters: [{ name: 'Drumroll', extensions: ['drumroll'] }, { name: 'All files', extensions: ['*'] }]
  });
  if (r.canceled || !r.filePath) return null;
  await fs.writeFile(r.filePath, String(data), 'utf8');
  return r.filePath;
});

ipcMain.handle('open-file', async () => {
  const r = await dialog.showOpenDialog(win, {
    title: 'Open drumroll', defaultPath: app.getPath('documents'), properties: ['openFile'],
    filters: [{ name: 'Drumroll or text', extensions: ['drumroll', 'json', 'txt'] }, { name: 'All files', extensions: ['*'] }]
  });
  if (r.canceled || !r.filePaths.length) return null;
  const p = r.filePaths[0];
  const st = await fs.stat(p);
  if (st.size > 1024 * 1024) throw new Error('too big');
  return { name: path.basename(p), data: await fs.readFile(p, 'utf8') };
});

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'File', submenu: [{ role: 'quit' }] },
    { label: 'View', submenu: [{ role: 'reload' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' }, { role: 'togglefullscreen' }] }
  ]));
  createWindow();
});
app.on('window-all-closed', () => app.quit());
