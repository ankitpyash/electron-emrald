import { User } from '../../../shared/entities/User'
import { CreateUserDto, UpdateUserDto } from '../../../shared/types'

export class UserService {
  async getAll(): Promise<User[]> {
    if (!window.electronAPI?.user) {
      throw new Error('electronAPI not available')
    }
    return window.electronAPI.user.getAll()
  }

  async create(userData: CreateUserDto): Promise<User> {
    if (!window.electronAPI?.user) {
      throw new Error('electronAPI not available')
    }
    return window.electronAPI.user.create(userData)
  }

  async update(id: number, userData: UpdateUserDto): Promise<User> {
    if (!window.electronAPI?.user) {
      throw new Error('electronAPI not available')
    }
    return window.electronAPI.user.update(id, userData)
  }

  async delete(id: number): Promise<void> {
    if (!window.electronAPI?.user) {
      throw new Error('electronAPI not available')
    }
    return window.electronAPI.user.delete(id)
  }
}

export const userService = new UserService()