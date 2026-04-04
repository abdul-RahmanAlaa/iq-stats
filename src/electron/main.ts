import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { isDev } from "./util.js";
import Store from "electron-store";

const store = new Store();

if (isDev()) {
  console.log("Store path:", store.path);
}

ipcMain.handle("store:get", (_, key: string) => store.get(key, null));
ipcMain.handle("store:set", (_, key: string, value: string) =>
  store.set(key, value),
);
ipcMain.handle("store:delete", (_, key: string) => store.delete(key));
ipcMain.handle("store:keys", () => Object.keys(store.store));

app.on("ready", () => {
  const iconPath = isDev()
    ? path.join(process.cwd(), "public/logo.png")
    : path.join(app.getAppPath(), "public/logo.png");

  const preloadPath = path.resolve(
    isDev()
      ? path.join(process.cwd(), "dist-electron/preload.js")
      : path.join(app.getAppPath(), "dist-electron/preload.js")
  );

  const mainWindow = new BrowserWindow({
    icon: iconPath,
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  if (isDev()) {
    mainWindow.loadURL("http://localhost:6969");
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), "/dist-react/index.html"));
  }
});
