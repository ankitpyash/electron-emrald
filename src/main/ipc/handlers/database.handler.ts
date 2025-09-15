import { ipcMain } from 'electron'
import { IPC_CHANNELS } from '../../../shared/constants/ipc-channels'
import { UserService } from '../../services/UserService'

export class DatabaseHandler {
  constructor(private userService: UserService) {
    this.setupHandlers()
  }

  private setupHandlers(): void {
    ipcMain.handle(IPC_CHANNELS.DATABASE.GET_USERS, () => 
      this.userService.getAll()
    )

    ipcMain.handle(IPC_CHANNELS.DATABASE.CREATE_USER, (_, userData) => 
      this.userService.create(userData)
    )

    ipcMain.handle(IPC_CHANNELS.DATABASE.UPDATE_USER, (_, id, userData) => 
      this.userService.update(id, userData)
    )

    ipcMain.handle(IPC_CHANNELS.DATABASE.DELETE_USER, (_, id) => 
      this.userService.delete(id)
    )
  }
}