const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  setOutput: () => ipcRenderer.invoke("SET_OUTPUT"),
  setInput: () => ipcRenderer.invoke("SET_INPUT"),
});
