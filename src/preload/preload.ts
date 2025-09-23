import { contextBridge, ipcRenderer } from 'electron'
import { CreateUserDto, UpdateUserDto } from '../shared/types'
import { IPC_CHANNELS } from '../shared/constants/ipc-channels'

const electronAPI = {
  user: {
    getAll: () => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.GET_USERS),
    create: (userData: CreateUserDto) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.CREATE_USER, userData),
    update: (id: number, userData: UpdateUserDto) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.UPDATE_USER, id, userData),
    delete: (id: number) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.DELETE_USER, id)
  },
  window: {
    minimize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.MINIMIZE),
    maximize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.MAXIMIZE),
    close: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.CLOSE)
  },
  system: {
    getLanguage: () => ipcRenderer.invoke(IPC_CHANNELS.SYSTEM.GET_LANGUAGE),
    setLanguage: (language: string) => ipcRenderer.invoke(IPC_CHANNELS.SYSTEM.SET_LANGUAGE, language)
  }
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)

export type ElectronAPI = typeof electronAPI