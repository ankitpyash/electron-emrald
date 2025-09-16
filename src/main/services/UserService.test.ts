import { describe, it, expect, beforeEach, vi } from 'vitest'
import { Repository } from 'typeorm'
import { UserService } from './UserService'
import { User } from '../../shared/entities/User'
import { DatabaseService } from './DatabaseService'

describe('UserService', () => {
  let userService: UserService
  let mockRepository: Repository<User>
  let mockDatabaseService: DatabaseService

  beforeEach(() => {
    mockRepository = {
      find: vi.fn(),
      create: vi.fn(),
      save: vi.fn(),
      findOne: vi.fn(),
      delete: vi.fn(),
    } as any

    mockDatabaseService = {
      getDataSource: vi.fn().mockReturnValue({
        getRepository: vi.fn().mockReturnValue(mockRepository),
      }),
    } as any

    userService = new UserService(mockDatabaseService)
  })

  describe('getAll', () => {
    it('should return all users', async () => {
      const mockUsers = [
        { id: 1, name: 'John', email: 'john@test.com', age: 25 },
        { id: 2, name: 'Jane', email: 'jane@test.com', age: 30 },
      ]
      mockRepository.find = vi.fn().mockResolvedValue(mockUsers)

      const result = await userService.getAll()

      expect(result).toEqual(mockUsers)
      expect(mockRepository.find).toHaveBeenCalledOnce()
    })
  })

  describe('create', () => {
    it('should create a new user', async () => {
      const userData = { name: 'John', email: 'john@test.com', age: 25 }
      const mockUser = { id: 1, ...userData }

      mockRepository.create = vi.fn().mockReturnValue(mockUser)
      mockRepository.save = vi.fn().mockResolvedValue(mockUser)

      const result = await userService.create(userData)

      expect(result).toEqual(mockUser)
      expect(mockRepository.create).toHaveBeenCalledWith(userData)
      expect(mockRepository.save).toHaveBeenCalledWith(mockUser)
    })
  })

  describe('update', () => {
    it('should update existing user', async () => {
      const userId = 1
      const updateData = { name: 'Updated Name' }
      const existingUser = { id: 1, name: 'John', email: 'john@test.com' }
      const updatedUser = { ...existingUser, ...updateData }

      mockRepository.findOne = vi.fn().mockResolvedValue(existingUser)
      mockRepository.save = vi.fn().mockResolvedValue(updatedUser)

      const result = await userService.update(userId, updateData)

      expect(result).toEqual(updatedUser)
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: userId },
      })
      expect(mockRepository.save).toHaveBeenCalledWith(updatedUser)
    })

    it('should throw error if user not found', async () => {
      mockRepository.findOne = vi.fn().mockResolvedValue(null)

      await expect(userService.update(999, { name: 'Test' })).rejects.toThrow(
        'User not found'
      )
    })
  })

  describe('delete', () => {
    it('should delete user', async () => {
      const userId = 1
      mockRepository.delete = vi.fn().mockResolvedValue({ affected: 1 })

      await userService.delete(userId)

      expect(mockRepository.delete).toHaveBeenCalledWith(userId)
    })
  })
})
