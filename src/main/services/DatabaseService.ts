import { DataSource } from 'typeorm'
import { User } from '../../shared/entities/User'
import path from 'path'
import { app } from 'electron'
import Database from 'better-sqlite3-multiple-ciphers'

export class DatabaseService {
  private dataSource: DataSource

  constructor() {
    const dbPath = path.join(app.getPath('userData'), 'database.sqlite')

    this.dataSource = new DataSource({
      type: 'better-sqlite3',
      database: dbPath,
      entities: [User],
      synchronize: true,
      logging: false,
      driver: Database,
      prepareDatabase: (db) => {
        db.pragma(`cipher='sqlcipher'`)
        db.pragma(`key='my-secret-key'`)
      },
    })

    this.initialize()
  }

  private async initialize(): Promise<void> {
    try {
      await this.dataSource.initialize()
      console.log('Database initialized successfully')
    } catch (error) {
      console.error('Database initialization failed:', error)
    }
  }

  getDataSource(): DataSource {
    return this.dataSource
  }
}
