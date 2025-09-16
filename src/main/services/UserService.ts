import { Repository } from 'typeorm'
import { User } from '../../shared/entities/User'
import { CreateUserDto, UpdateUserDto, IUserService } from '../../shared/types'
import { DatabaseService } from './DatabaseService'

export class UserService implements IUserService {
  private userRepository: Repository<User>

  constructor(private databaseService: DatabaseService) {
    this.userRepository = this.databaseService
      .getDataSource()
      .getRepository(User)
  }

  async getAll(): Promise<User[]> {
    return this.userRepository.find()
  }

  async create(userData: CreateUserDto): Promise<User> {
    const user = this.userRepository.create(userData)
    return this.userRepository.save(user)
  }

  async update(id: number, userData: UpdateUserDto): Promise<User> {
    await this.userRepository.update(id, userData)
    const user = await this.userRepository.findOneBy({ id })
    if (!user) {
      throw new Error('User not found')
    }
    return user
  }

  async delete(id: number): Promise<void> {
    await this.userRepository.delete(id)
  }
}
