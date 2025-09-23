import { DataSource } from 'typeorm'
import { User } from '../../shared/entities/User'
import path from 'path'
import { app } from 'electron'
import { MigrationService } from './MigrationService'
import { InitialMigration1700000000000 } from '../migrations/1700000000000-InitialMigration'

export class DatabaseService {
  private dataSource: DataSource
  private migrationService: MigrationService

  constructor() {
    const dbPath = path.join(app.getPath('userData'), 'database.sqlite')
    
    this.dataSource = new DataSource({
      type: 'better-sqlite3',
      database: dbPath,
      entities: [User],
      migrations: [InitialMigration1700000000000],
      synchronize: false,
      migrationsRun: true,
      logging: false
    })

    this.migrationService = new MigrationService(this.dataSource)
    this.initialize()
  }

  private async initialize(): Promise<void> {
    try {
      await this.dataSource.initialize()
      
      // Create backup before running migrations
      await this.migrationService.createBackup()
      
      // Run pending migrations
      await this.migrationService.runMigrations()
      
      console.log('Database initialized successfully')
    } catch (error) {
      console.error('Database initialization failed:', error)
      throw error
    }
  }

  getDataSource(): DataSource {
    return this.dataSource
  }

  getMigrationService(): MigrationService {
    return this.migrationService
  }
}