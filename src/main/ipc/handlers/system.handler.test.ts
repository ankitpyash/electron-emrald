import { describe, it, expect, vi, beforeEach } from 'vitest'
import { SystemHandler } from './system.handler'
import { app } from 'electron'

vi.mock('electron', () => ({
  ipcMain: {
    handle: vi.fn()
  },
  app: {
    getLocale: vi.fn()
  }
}))

describe('SystemHandler', () => {
  let systemHandler: SystemHandler
  const mockApp = app as any

  beforeEach(() => {
    vi.clearAllMocks()
    systemHandler = new SystemHandler()
  })

  describe('getSystemLanguage', () => {
    it('should return "en" for English locales', () => {
      mockApp.getLocale.mockReturnValue('en-US')
      const handler = (systemHandler as any).getSystemLanguage
      expect(handler()).toBe('en')
    })

    it('should return "es" for Spanish locales', () => {
      mockApp.getLocale.mockReturnValue('es-ES')
      const handler = (systemHandler as any).getSystemLanguage
      expect(handler()).toBe('es')
    })

    it('should return "en" for unsupported locales', () => {
      mockApp.getLocale.mockReturnValue('fr-FR')
      const handler = (systemHandler as any).getSystemLanguage
      expect(handler()).toBe('en')
    })
  })
})