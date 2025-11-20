import path from "node:path";
import { app, BrowserWindow, dialog, ipcMain } from "electron";
import started from "electron-squirrel-startup";

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

const DIALOG_SETTINGS: Electron.OpenDialogSyncOptions = {
  properties: ["openDirectory", "multiSelections"],
  filters: [
    {
      name: "Images",
      extensions: ["jpg", "jpeg", "png", "gif", "heic", "tiff", "mov", "mp4"],
    },
  ],
};

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(
        __dirname,
        "..",
        "renderer",
        MAIN_WINDOW_VITE_NAME,
        "index.html",
      ),
    );
  }

  const state = {
    input: [] as string[],
    output: [] as string[],
  };

  ipcMain.handle("SET_INPUT", async () => {
    const result = dialog.showOpenDialogSync({
      ...DIALOG_SETTINGS,
      title: "Select input folder(s)",
    });
    if (result) state.input = result;
    return result;
  });

  ipcMain.handle("SET_OUTPUT", async () => {
    const result = dialog.showOpenDialogSync({
      ...DIALOG_SETTINGS,
      title: "Select output folder",
    });
    if (result) state.output = result;
    return result;
  });
}

app.on("ready", createWindow);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
