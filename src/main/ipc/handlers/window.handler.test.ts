import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ipcMain, BrowserWindow } from 'electron'
import { WindowHandler } from './window.handler'
import { IPC_CHANNELS } from '../../../shared/constants/ipc-channels'

// Mock electron
vi.mock('electron', () => ({
  ipcMain: {
    handle: vi.fn()
  },
  BrowserWindow: vi.fn()
}))

describe('WindowHandler', () => {
  let windowHandler: WindowHandler
  let mockMainWindow: BrowserWindow

  beforeEach(() => {
    mockMainWindow = {
      minimize: vi.fn(),
      maximize: vi.fn(),
      unmaximize: vi.fn(),
      close: vi.fn(),
      isMaximized: vi.fn()
    } as any

    vi.clearAllMocks()
  })

  describe('constructor', () => {
    it('should setup IPC handlers', () => {
      windowHandler = new WindowHandler(mockMainWindow)

      expect(ipcMain.handle).toHaveBeenCalledWith(
        IPC_CHANNELS.WINDOW.MINIMIZE,
        expect.any(Function)
      )
      expect(ipcMain.handle).toHaveBeenCalledWith(
        IPC_CHANNELS.WINDOW.MAXIMIZE,
        expect.any(Function)
      )
      expect(ipcMain.handle).toHaveBeenCalledWith(
        IPC_CHANNELS.WINDOW.CLOSE,
        expect.any(Function)
      )
    })
  })

  describe('IPC handlers', () => {
    beforeEach(() => {
      windowHandler = new WindowHandler(mockMainWindow)
    })

    it('should handle MINIMIZE', () => {
      const handleCall = (ipcMain.handle as any).mock.calls.find(
        (call: any) => call[0] === IPC_CHANNELS.WINDOW.MINIMIZE
      )
      const handler = handleCall[1]

      handler()

      expect(mockMainWindow.minimize).toHaveBeenCalledOnce()
    })

    it('should handle MAXIMIZE when window is not maximized', () => {
      mockMainWindow.isMaximized = vi.fn().mockReturnValue(false)
      
      const handleCall = (ipcMain.handle as any).mock.calls.find(
        (call: any) => call[0] === IPC_CHANNELS.WINDOW.MAXIMIZE
      )
      const handler = handleCall[1]

      handler()

      expect(mockMainWindow.isMaximized).toHaveBeenCalledOnce()
      expect(mockMainWindow.maximize).toHaveBeenCalledOnce()
      expect(mockMainWindow.unmaximize).not.toHaveBeenCalled()
    })

    it('should handle MAXIMIZE when window is maximized', () => {
      mockMainWindow.isMaximized = vi.fn().mockReturnValue(true)
      
      const handleCall = (ipcMain.handle as any).mock.calls.find(
        (call: any) => call[0] === IPC_CHANNELS.WINDOW.MAXIMIZE
      )
      const handler = handleCall[1]

      handler()

      expect(mockMainWindow.isMaximized).toHaveBeenCalledOnce()
      expect(mockMainWindow.unmaximize).toHaveBeenCalledOnce()
      expect(mockMainWindow.maximize).not.toHaveBeenCalled()
    })

    it('should handle CLOSE', () => {
      const handleCall = (ipcMain.handle as any).mock.calls.find(
        (call: any) => call[0] === IPC_CHANNELS.WINDOW.CLOSE
      )
      const handler = handleCall[1]

      handler()

      expect(mockMainWindow.close).toHaveBeenCalledOnce()
    })
  })
})