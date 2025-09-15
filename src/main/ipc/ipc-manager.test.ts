import { describe, it, expect, beforeEach, vi } from 'vitest'
import { BrowserWindow } from 'electron'
import { IpcManager } from './ipc-manager'
import { UserService } from '../services/UserService'
import { DatabaseHandler } from './handlers/database.handler'
import { WindowHandler } from './handlers/window.handler'

// Mock handlers
vi.mock('./handlers/database.handler', () => ({
  DatabaseHandler: vi.fn()
}))
vi.mock('./handlers/window.handler', () => ({
  WindowHandler: vi.fn()
}))

describe('IpcManager', () => {
  let ipcManager: IpcManager
  let mockUserService: UserService
  let mockMainWindow: BrowserWindow

  beforeEach(() => {
    mockUserService = {} as UserService
    mockMainWindow = {} as BrowserWindow

    vi.clearAllMocks()
  })

  describe('constructor', () => {
    it('should create handlers', () => {
      ipcManager = new IpcManager(mockUserService, mockMainWindow)

      expect(DatabaseHandler).toHaveBeenCalledWith(mockUserService)
      expect(WindowHandler).toHaveBeenCalledWith(mockMainWindow)
    })
  })

  describe('initialize', () => {
    it('should log initialization message', () => {
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {})
      
      ipcManager = new IpcManager(mockUserService, mockMainWindow)
      ipcManager.initialize()

      expect(consoleSpy).toHaveBeenCalledWith('IPC handlers initialized')
      
      consoleSpy.mockRestore()
    })
  })
})