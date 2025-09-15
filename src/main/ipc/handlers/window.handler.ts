import { ipcMain, BrowserWindow } from 'electron'
import { IPC_CHANNELS } from '../../../shared/constants/ipc-channels'

export class WindowHandler {
  constructor(private mainWindow: BrowserWindow) {
    this.setupHandlers()
  }

  private setupHandlers(): void {
    ipcMain.handle(IPC_CHANNELS.WINDOW.MINIMIZE, () => {
      this.mainWindow.minimize()
    })

    ipcMain.handle(IPC_CHANNELS.WINDOW.MAXIMIZE, () => {
      if (this.mainWindow.isMaximized()) {
        this.mainWindow.unmaximize()
      } else {
        this.mainWindow.maximize()
      }
    })

    ipcMain.handle(IPC_CHANNELS.WINDOW.CLOSE, () => {
      this.mainWindow.close()
    })

  }
}