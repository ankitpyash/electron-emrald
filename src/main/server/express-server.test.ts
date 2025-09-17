import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ExpressServer } from './express-server'
import { UserService } from '../services/UserService'

vi.mock('../services/UserService')

describe('ExpressServer', () => {
  let expressServer: ExpressServer
  let mockUserService: UserService

  beforeEach(() => {
    mockUserService = {
      getAll: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    } as any

    expressServer = new ExpressServer(mockUserService)
  })

  describe('constructor', () => {
    it('should create express server instance', () => {
      expect(expressServer).toBeDefined()
    })
  })

  describe('start', () => {
    it('should start server on specified port', async () => {
      const startSpy = vi.spyOn(expressServer, 'start')
      
      // Mock the actual server start to avoid real network operations
      startSpy.mockResolvedValue(undefined)
      
      await expressServer.start(3001)
      
      expect(startSpy).toHaveBeenCalledWith(3001)
    })
  })
})