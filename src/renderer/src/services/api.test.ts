import { describe, it, expect, vi, beforeEach } from 'vitest'
import axios, { type AxiosInstance } from 'axios'
import { userAPI } from './api'

vi.mock('axios')
const mockedAxios = vi.mocked(axios, true)

describe('userAPI', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should get all users', async () => {
    const mockUsers = [{ id: 1, name: 'Test', email: 'test@test.com' }]
    vi.mocked(mockedAxios.create).mockReturnValue({
      get: vi.fn().mockResolvedValue({ data: mockUsers }),
    } as unknown as AxiosInstance)

    const users = await userAPI.getAll()
    expect(users).toEqual(mockUsers)
  })

  it('should create a user', async () => {
    const mockUser = { id: 1, name: 'Test', email: 'test@test.com' }
    const userData = { name: 'Test', email: 'test@test.com' }

    vi.mocked(mockedAxios.create).mockReturnValue({
      post: vi.fn().mockResolvedValue({ data: mockUser }),
    } as unknown as AxiosInstance)

    const user = await userAPI.create(userData)
    expect(user).toEqual(mockUser)
  })
})
