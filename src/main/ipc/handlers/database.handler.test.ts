import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ipcMain } from 'electron'
import { UserService } from '../../services/UserService'
import { IPC_CHANNELS } from '../../../shared/constants/ipc-channels'

// Mock electron ipcMain
vi.mock('electron', () => ({
  ipcMain: {
    handle: vi.fn(),
  },
}))

describe('DatabaseHandler', () => {
  let databaseHandler: any
  let mockUserService: UserService

  beforeEach(() => {
    mockUserService = {
      getAll: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    } as any

    vi.clearAllMocks()
  })

  describe('constructor', () => {
    it('should setup IPC handlers', async () => {
      const { DatabaseHandler } = await import('./database.handler')
      databaseHandler = new DatabaseHandler(mockUserService)

      expect(ipcMain.handle).toHaveBeenCalledWith(
        IPC_CHANNELS.DATABASE.GET_USERS,
        expect.any(Function)
      )
      expect(ipcMain.handle).toHaveBeenCalledWith(
        IPC_CHANNELS.DATABASE.CREATE_USER,
        expect.any(Function)
      )
      expect(ipcMain.handle).toHaveBeenCalledWith(
        IPC_CHANNELS.DATABASE.UPDATE_USER,
        expect.any(Function)
      )
      expect(ipcMain.handle).toHaveBeenCalledWith(
        IPC_CHANNELS.DATABASE.DELETE_USER,
        expect.any(Function)
      )
    })
  })

  describe('IPC handlers', () => {
    beforeEach(async () => {
      const { DatabaseHandler } = await import('./database.handler')
      databaseHandler = new DatabaseHandler(mockUserService)
    })

    it('should handle GET_USERS', () => {
      const handleCall = (ipcMain.handle as any).mock.calls.find(
        (call: any) => call[0] === IPC_CHANNELS.DATABASE.GET_USERS
      )
      const handler = handleCall[1]

      handler()

      expect(mockUserService.getAll).toHaveBeenCalledOnce()
    })

    it('should handle CREATE_USER', () => {
      const handleCall = (ipcMain.handle as any).mock.calls.find(
        (call: any) => call[0] === IPC_CHANNELS.DATABASE.CREATE_USER
      )
      const handler = handleCall[1]
      const userData = { name: 'Test', email: 'test@test.com' }

      handler(null, userData)

      expect(mockUserService.create).toHaveBeenCalledWith(userData)
    })

    it('should handle UPDATE_USER', () => {
      const handleCall = (ipcMain.handle as any).mock.calls.find(
        (call: any) => call[0] === IPC_CHANNELS.DATABASE.UPDATE_USER
      )
      const handler = handleCall[1]
      const id = 1
      const userData = { name: 'Updated' }

      handler(null, id, userData)

      expect(mockUserService.update).toHaveBeenCalledWith(id, userData)
    })

    it('should handle DELETE_USER', () => {
      const handleCall = (ipcMain.handle as any).mock.calls.find(
        (call: any) => call[0] === IPC_CHANNELS.DATABASE.DELETE_USER
      )
      const handler = handleCall[1]
      const id = 1

      handler(null, id)

      expect(mockUserService.delete).toHaveBeenCalledWith(id)
    })
  })
})
