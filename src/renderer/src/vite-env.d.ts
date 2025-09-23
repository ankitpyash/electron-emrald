/// <reference types="vite/client" />

import { ElectronAPI } from '../../preload/preload'
import { User } from '../../shared/entities/User'
import { CreateUserDto, UpdateUserDto } from '../../shared/types'

declare global {
  interface Window {
    electronAPI: ElectronAPI & {
      user: {
        getAll: () => Promise<User[]>
        create: (userData: CreateUserDto) => Promise<User>
        update: (id: number, userData: UpdateUserDto) => Promise<User>
        delete: (id: number) => Promise<void>
      }
      window: {
        minimize: () => Promise<void>
        maximize: () => Promise<void>
        close: () => Promise<void>
      }
      system: {
        getLanguage: () => Promise<string>
        setLanguage: (language: string) => Promise<void>
      }
    }
  }
}