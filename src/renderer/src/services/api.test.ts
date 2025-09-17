import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios from 'axios'
import { userAPI } from './api'

vi.mock('axios')
const mockedAxios = vi.mocked(axios)

describe('userAPI', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should get all users', async () => {
    const mockUsers = [{ id: 1, name: 'Test', email: 'test@test.com' }]
    mockedAxios.create.mockReturnValue({
      get: vi.fn().mockResolvedValue({ data: mockUsers }),
    } as any)

    const users = await userAPI.getAll()
    expect(users).toEqual(mockUsers)
  })

  it('should create a user', async () => {
    const mockUser = { id: 1, name: 'Test', email: 'test@test.com' }
    const userData = { name: 'Test', email: 'test@test.com' }
    
    mockedAxios.create.mockReturnValue({
      post: vi.fn().mockResolvedValue({ data: mockUser }),
    } as any)

    const user = await userAPI.create(userData)
    expect(user).toEqual(mockUser)
  })
})