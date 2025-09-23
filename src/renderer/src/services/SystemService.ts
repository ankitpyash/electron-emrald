export class SystemService {
  async getLanguage(): Promise<string> {
    if (!window.electronAPI?.system) {
      throw new Error('electronAPI not available')
    }
    return window.electronAPI.system.getLanguage()
  }

  async setLanguage(language: string): Promise<void> {
    if (!window.electronAPI?.system) {
      throw new Error('electronAPI not available')
    }
    return window.electronAPI.system.setLanguage(language)
  }
}

export const systemService = new SystemService()