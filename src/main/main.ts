import { app, BrowserWindow } from 'electron'
import path from 'path'
import { DatabaseService } from './services/DatabaseService'
import { UserService } from './services/UserService'
import { IpcManager } from './ipc/ipc-manager'

class Application {
  private mainWindow: BrowserWindow | null = null
  private databaseService: DatabaseService
  private userService: UserService
  private ipcManager: IpcManager | null = null

  constructor() {
    this.databaseService = new DatabaseService()
    this.userService = new UserService(this.databaseService)
    this.init()
  }

  private init(): void {
    app.whenReady().then(() => {
      this.createWindow()
      this.setupIpcHandlers()
    })

    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit()
      }
    })

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        this.createWindow()
      }
    })
  }

  private createWindow(): void {
    this.mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: path.join(__dirname, '../preload/preload.js'),
      },
    })

    const isDev = !app.isPackaged
    if (isDev) {
      this.mainWindow.loadURL('http://localhost:5173')
      this.mainWindow.webContents.openDevTools()
    } else {
      this.mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
    }
  }

  private setupIpcHandlers(): void {
    if (this.mainWindow) {
      this.ipcManager = new IpcManager(this.userService, this.mainWindow)
      this.ipcManager.initialize()
    }
  }
}

new Application()
