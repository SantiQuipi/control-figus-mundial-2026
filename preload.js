const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('figusApi', {
  load: () => ipcRenderer.invoke('figus:load'),
  save: (collected) => ipcRenderer.invoke('figus:save', collected),
  /** Escritura síncrona para flush al cerrar (evita pérdida si el IPC async no termina). */
  saveSync: (collected) => {
    try {
      return ipcRenderer.sendSync('figus:saveSync', collected);
    } catch {
      return false;
    }
  },
});
