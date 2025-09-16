import { BrowserWindow } from 'electron'
import { UserService } from '../services/UserService'
import { DatabaseHandler } from './handlers/database.handler'
import { WindowHandler } from './handlers/window.handler'

export class IpcManager {
  private databaseHandler: DatabaseHandler
  private windowHandler: WindowHandler

  constructor(userService: UserService, mainWindow: BrowserWindow) {
    this.databaseHandler = new DatabaseHandler(userService)
    this.windowHandler = new WindowHandler(mainWindow)
  }

  public initialize(): void {
    // Handlers are automatically initialized in their constructors
    console.log('IPC handlers initialized')
  }
}
