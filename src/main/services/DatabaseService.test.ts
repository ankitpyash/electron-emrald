import { describe, it, expect, beforeEach, vi } from 'vitest'
import { DataSource } from 'typeorm'
import { DatabaseService } from './DatabaseService'

// Mock electron app
vi.mock('electron', () => ({
  app: {
    getPath: vi.fn().mockReturnValue('/mock/path'),
  },
}))

// Mock TypeORM DataSource
const mockDataSourceInstance = {
  initialize: vi.fn().mockResolvedValue(undefined),
  getRepository: vi.fn(),
}

vi.mock('typeorm', () => ({
  DataSource: vi.fn().mockImplementation(() => mockDataSourceInstance),
}))

describe('DatabaseService', () => {
  let databaseService: DatabaseService
  let mockDataSource: DataSource

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('constructor', () => {
    it('should create DataSource with correct configuration', () => {
      databaseService = new DatabaseService()

      expect(DataSource).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'better-sqlite3',
          database: '/mock/path/database.sqlite',
          synchronize: true,
          logging: false,
        })
      )
    })
  })

  describe('getDataSource', () => {
    it('should return the data source', () => {
      databaseService = new DatabaseService()
      const result = databaseService.getDataSource()

      expect(result).toBeDefined()
    })
  })
})
