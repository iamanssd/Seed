import { app, BrowserWindow } from 'electron';
import path from 'path';

export const createMainWindow = () => {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    

    frame: false,
    autoHideMenuBar: true,


    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  const devURL = 'http://localhost:5173';
  const prodURL = path.join(__dirname, '../../renderer/index.html');

  win.loadURL(app.isPackaged ? `file://${prodURL}` : devURL);
};