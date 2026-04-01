import { app, BrowserWindow } from "electron";
import path from "path";
import { isDev } from "./util.js";

app.on("ready", () => {
  const iconPath = isDev()
    ? path.join(process.cwd(), "public/logo.png")
    : path.join(app.getAppPath(), "public/logo.png");

  const mainWindow = new BrowserWindow({
    icon: iconPath,
  });
  if (isDev()) {
    mainWindow.loadURL("http://localhost:6969");
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), "/dist-react/index.html"));
  }
});
