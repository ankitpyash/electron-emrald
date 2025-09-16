export const IPC_CHANNELS = {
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

export type IpcChannels = typeof IPC_CHANNELS
