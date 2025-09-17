import express from 'express'
import cors from 'cors'
import { UserService } from '../services/UserService'

export class ExpressServer {
  private app: express.Application
  private server: any

  constructor(private userService: UserService) {
    this.app = express()
    this.setupMiddleware()
    this.setupRoutes()
  }

  private setupMiddleware(): void {
    this.app.use(cors())
    this.app.use(express.json())
  }

  private setupRoutes(): void {
    this.app.get('/api/users', async (req, res) => {
      try {
        const users = await this.userService.getAll()
        res.json(users)
      } catch (error) {
        console.error('Failed to fetch users:', error)
        res.status(500).json({ error: 'Failed to fetch users' })
      }
    })

    this.app.post('/api/users', async (req, res) => {
      try {
        const user = await this.userService.create(req.body)
        res.status(201).json(user)
      } catch (error) {
        console.error('Failed to create user:', error)
        res.status(500).json({ error: 'Failed to create user' })
      }
    })

    this.app.put('/api/users/:id', async (req, res) => {
      try {
        const id = parseInt(req.params.id)
        if (isNaN(id)) {
          return res.status(400).json({ error: 'Invalid user ID' })
        }
        const user = await this.userService.update(id, req.body)
        return res.json(user)
      } catch (error) {
        console.error('Failed to update user:', error)
        return res.status(500).json({ error: 'Failed to update user' })
      }
    })

    this.app.delete('/api/users/:id', async (req, res) => {
      try {
        const id = parseInt(req.params.id)
        if (isNaN(id)) {
          return res.status(400).json({ error: 'Invalid user ID' })
        }
        await this.userService.delete(id)
        return res.status(204).send()
      } catch (error) {
        console.error('Failed to delete user:', error)
        return res.status(500).json({ error: 'Failed to delete user' })
      }
    })
  }

  start(port: number = 3001): Promise<void> {
    return new Promise((resolve) => {
      this.server = this.app.listen(port, () => {
        console.log(`Express server running on port ${port}`)
        resolve()
      })
    })
  }

  stop(): void {
    if (this.server) {
      this.server.close()
    }
  }
}
