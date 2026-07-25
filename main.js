const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const fsp = require('fs/promises');

function statePath() {
  return path.join(app.getPath('userData'), 'figus-mundial-2026.json');
}

function loadState() {
  try {
    const p = statePath();
    if (fs.existsSync(p)) {
      const raw = fs.readFileSync(p, 'utf8');
      const data = JSON.parse(raw);
      return data && typeof data === 'object' ? data : {};
    }
  } catch (_) {}
  return {};
}

async function saveState(collected) {
  await fsp.writeFile(statePath(), JSON.stringify(collected), 'utf8');
}

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 900,
    minWidth: 900,
    minHeight: 640,
    backgroundColor: '#07131f',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    title: 'Control Figus — Mundial 2026 · by Santiago Quipildor',
  });

  mainWindow.loadFile('index.html');

  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F5') {
      event.preventDefault();
      mainWindow.webContents.reloadIgnoringCache();
    }
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.handle('figus:load', () => loadState());

ipcMain.handle('figus:save', async (_event, collected) => {
  if (collected && typeof collected === 'object') {
    await saveState(collected);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.on('figus:saveSync', (event, collected) => {
  try {
    if (collected && typeof collected === 'object') {
      fs.writeFileSync(statePath(), JSON.stringify(collected), 'utf8');
      event.returnValue = true;
    } else {
      event.returnValue = false;
    }
  } catch {
    event.returnValue = false;
  }
});
