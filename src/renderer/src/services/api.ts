import axios from 'axios'
import { User } from '../../../shared/entities/User'
import { CreateUserDto, UpdateUserDto } from '../../../shared/types'

const API_BASE_URL = 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const userAPI = {
  getAll: async (): Promise<User[]> => {
    const response = await api.get<User[]>('/users')
    return response.data
  },

  create: async (userData: CreateUserDto): Promise<User> => {
    const response = await api.post<User>('/users', userData)
    return response.data
  },

  update: async (id: number, userData: UpdateUserDto): Promise<User> => {
    const response = await api.put<User>(`/users/${id}`, userData)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`)
  },
}
