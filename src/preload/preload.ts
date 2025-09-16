import { contextBridge, ipcRenderer } from 'electron'
import { CreateUserDto, UpdateUserDto } from '../shared/types'

const IPC_CHANNELS = {
  DATABASE: {
    GET_USERS: 'database:get-users',
    CREATE_USER: 'database:create-user',
    UPDATE_USER: 'database:update-user',
    DELETE_USER: 'database:delete-user',
  },
  WINDOW: {
    MINIMIZE: 'window:minimize',
    MAXIMIZE: 'window:maximize',
    CLOSE: 'window:close',
  },
} as const

const electronAPI = {
  user: {
    getAll: () => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.GET_USERS),
    create: (userData: CreateUserDto) =>
      ipcRenderer.invoke(IPC_CHANNELS.DATABASE.CREATE_USER, userData),
    update: (id: number, userData: UpdateUserDto) =>
      ipcRenderer.invoke(IPC_CHANNELS.DATABASE.UPDATE_USER, id, userData),
    delete: (id: number) =>
      ipcRenderer.invoke(IPC_CHANNELS.DATABASE.DELETE_USER, id),
  },
  window: {
    minimize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.MINIMIZE),
    maximize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.MAXIMIZE),
    close: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.CLOSE),
  },
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)

export type ElectronAPI = typeof electronAPI
