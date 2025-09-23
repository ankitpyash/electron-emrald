import { ipcMain, app } from 'electron'
import { IPC_CHANNELS } from '../../../shared/constants/ipc-channels'

export class SystemHandler {
  constructor() {
    this.setupHandlers()
  }

  private setupHandlers(): void {
    ipcMain.handle(IPC_CHANNELS.SYSTEM.GET_LANGUAGE, this.getSystemLanguage)
    ipcMain.handle(IPC_CHANNELS.SYSTEM.SET_LANGUAGE, this.setLanguage)
  }

  private getSystemLanguage(): string {
    const locale = app.getLocale()
    // Extract language code (e.g., 'en-US' -> 'en', 'es-ES' -> 'es')
    const language = locale.split('-')[0]
    // Return supported language or fallback to English
    return ['en', 'es'].includes(language) ? language : 'en'
  }

  private setLanguage = (_event: any, language: string): void => {
    if (['en', 'es'].includes(language)) {
      // Language setting logic here
    }
  }
}