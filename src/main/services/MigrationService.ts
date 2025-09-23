import { DataSource } from 'typeorm'
import { app } from 'electron'
import fs from 'fs'
import path from 'path'

export class MigrationService {
  private dataSource: DataSource

  constructor(dataSource: DataSource) {
    this.dataSource = dataSource
  }

  async runMigrations(): Promise<void> {
    try {
      console.log('Running database migrations...')
      await this.dataSource.runMigrations()
      console.log('Migrations completed successfully')
    } catch (error) {
      console.error('Migration failed:', error)
      throw error
    }
  }

  async checkPendingMigrations(): Promise<boolean> {
    try {
      const pendingMigrations = await this.dataSource.showMigrations()
      return pendingMigrations.length > 0
    } catch (error) {
      console.error('Error checking migrations:', error)
      return false
    }
  }

  async createBackup(): Promise<string> {
    const dbPath = path.join(app.getPath('userData'), 'database.sqlite')
    const backupPath = path.join(app.getPath('userData'), `database_backup_${Date.now()}.sqlite`)
    
    try {
      if (fs.existsSync(dbPath)) {
        fs.copyFileSync(dbPath, backupPath)
        console.log(`Database backup created: ${backupPath}`)
        return backupPath
      }
    } catch (error) {
      console.error('Backup creation failed:', error)
    }
    
    return ''
  }
}