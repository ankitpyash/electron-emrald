import { describe, it, expect } from 'vitest'

describe('IPC_CHANNELS', () => {
  it('should have DATABASE channels', async () => {
    const { IPC_CHANNELS } = await import('./ipc-channels')
    
    expect(IPC_CHANNELS.DATABASE).toBeDefined()
    expect(IPC_CHANNELS.DATABASE.GET_USERS).toBe('database:get-users')
    expect(IPC_CHANNELS.DATABASE.CREATE_USER).toBe('database:create-user')
    expect(IPC_CHANNELS.DATABASE.UPDATE_USER).toBe('database:update-user')
    expect(IPC_CHANNELS.DATABASE.DELETE_USER).toBe('database:delete-user')
  })

  it('should have WINDOW channels', async () => {
    const { IPC_CHANNELS } = await import('./ipc-channels')
    
    expect(IPC_CHANNELS.WINDOW).toBeDefined()
    expect(IPC_CHANNELS.WINDOW.MINIMIZE).toBe('window:minimize')
    expect(IPC_CHANNELS.WINDOW.MAXIMIZE).toBe('window:maximize')
    expect(IPC_CHANNELS.WINDOW.CLOSE).toBe('window:close')
  })

  it('should have consistent naming pattern', async () => {
    const { IPC_CHANNELS } = await import('./ipc-channels')
    
    // Database channels should start with 'database:'
    Object.values(IPC_CHANNELS.DATABASE).forEach(channel => {
      expect(channel).toMatch(/^database:/)
    })

    // Window channels should start with 'window:'
    Object.values(IPC_CHANNELS.WINDOW).forEach(channel => {
      expect(channel).toMatch(/^window:/)
    })
  })
})