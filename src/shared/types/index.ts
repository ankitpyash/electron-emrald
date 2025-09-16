import { User } from '../entities/User'

export interface CreateUserDto {
  name: string
  email: string
  age?: number
}

export interface UpdateUserDto {
  name?: string
  email?: string
  age?: number
}

export interface IUserRepository {
  findAll(): Promise<User[]>
  create(userData: CreateUserDto): Promise<User>
  update(id: number, userData: UpdateUserDto): Promise<User>
  delete(id: number): Promise<void>
}

export interface IUserService {
  getAll(): Promise<User[]>
  create(userData: CreateUserDto): Promise<User>
  update(id: number, userData: UpdateUserDto): Promise<User>
  delete(id: number): Promise<void>
}
