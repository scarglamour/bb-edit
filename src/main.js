require("@electron/remote/main").initialize();

const { app, BrowserWindow, dialog } = require("electron");
const path = require("path");
const url = require("url");
const fs = require("fs");

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let win;

function createWindow() {
  // Create the browser window.
  win = new BrowserWindow({
    width: 1050,
    height: 820,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
    },
  });
  win.setMenuBarVisibility(false);

  require("@electron/remote/main").enable(win.webContents);

  // and load the index.html of the app.
  win.loadURL(
    url.format({
      pathname: path.join(__dirname, "renderer", "index.html"),
      protocol: "file:",
      slashes: true,
    })
  );

  // The page blocks closing and reloading while it has unsaved changes.
  win.webContents.on("will-prevent-unload", (event) => {
    const choice = dialog.showMessageBoxSync(win, {
      type: "warning",
      title: "Unsaved changes",
      message: "You have unsaved changes.",
      detail: "Leaving now will discard them.",
      buttons: ["Discard changes", "Keep editing"],
      defaultId: 1,
      cancelId: 1,
      noLink: true,
    });
    // Preventing this event lets the window unload anyway.
    if (choice === 0) event.preventDefault();
  });

  // show DEBUG
  // win.webContents.openDevTools({ mode: "bottom" });

  // Emitted when the window is closed.
  win.on("closed", () => {
    // Dereference the window object, usually you would store windows
    // in an array if your app supports multi windows, this is the time
    // when you should delete the corresponding element.
    win = null;
  });
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(createWindow);

// Quit when all windows are closed.
app.on("window-all-closed", () => {
  app.quit();
});
