import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronStore", {
  get: (key: string) => ipcRenderer.invoke("store:get", key),
  set: (key: string, value: string) =>
    ipcRenderer.invoke("store:set", key, value),
  delete: (key: string) => ipcRenderer.invoke("store:delete", key),
  keys: () => ipcRenderer.invoke("store:keys"),
});
