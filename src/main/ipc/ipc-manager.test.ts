import { describe, it, expect, beforeEach, vi } from 'vitest'
import { BrowserWindow } from 'electron'
import { IpcManager } from './ipc-manager'
import { WindowHandler } from './handlers/window.handler'

// Mock handlers
vi.mock('./handlers/window.handler', () => ({
  WindowHandler: vi.fn(),
}))

describe('IpcManager', () => {
  let ipcManager: IpcManager
  let mockMainWindow: BrowserWindow

  beforeEach(() => {
    mockMainWindow = {} as BrowserWindow
    vi.clearAllMocks()
  })

  describe('constructor', () => {
    it('should create window handler', () => {
      ipcManager = new IpcManager(mockMainWindow)

      expect(WindowHandler).toHaveBeenCalledWith(mockMainWindow)
    })
  })

  describe('initialize', () => {
    it('should log initialization message', () => {
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {})

      ipcManager = new IpcManager(mockMainWindow)
      ipcManager.initialize()

      expect(consoleSpy).toHaveBeenCalledWith('Window IPC handlers initialized')

      consoleSpy.mockRestore()
    })
  })
})
