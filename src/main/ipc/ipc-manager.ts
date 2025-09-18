import { BrowserWindow } from 'electron'
import { WindowHandler } from './handlers/window.handler'

export class IpcManager {
  private windowHandler: WindowHandler

  constructor(mainWindow: BrowserWindow) {
    this.windowHandler = new WindowHandler(mainWindow)
  }

  public initialize(): void {
    // Handlers are automatically initialized in their constructors
    console.log('Window IPC handlers initialized')
  }
}
