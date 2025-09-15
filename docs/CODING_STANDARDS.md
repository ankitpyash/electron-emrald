# Electron Emerald - Coding Standards

## Table of Contents

- [General Guidelines](#general-guidelines)
- [Main Process (Node.js)](#main-process-nodejs)
- [Preload Scripts](#preload-scripts)
- [IPC Communication](#ipc-communication)
- [Renderer Process](#renderer-process)
- [TypeScript Standards](#typescript-standards)
- [Error Handling](#error-handling)
- [Security Standards](#security-standards)

## General Guidelines

### File Naming Conventions

```typescript
// ✅ Good
UserService.ts          // PascalCase for classes
ipc-channels.ts         // kebab-case for constants
main.ts                 // lowercase for entry points
App.tsx                 // PascalCase for React components

// ❌ Bad
userservice.ts
IPC_CHANNELS.ts
Main.ts
app.tsx
```

### Import Organization

```typescript
// ✅ Good - Organized imports
// 1. Node modules
import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'path'

// 2. Internal modules (absolute paths)
import { DatabaseService } from './services/DatabaseService'
import { IPC_CHANNELS } from '../shared/constants/ipc-channels'

// 3. Relative imports
import { UserService } from './UserService'

// ❌ Bad - Mixed import order
import { UserService } from './UserService'
import { app } from 'electron'
import { IPC_CHANNELS } from '../shared/constants/ipc-channels'
```

## Main Process (Node.js)

### Application Structure

```typescript
// ✅ Good - Clean application class
class Application {
  private mainWindow: BrowserWindow | null = null
  private databaseService: DatabaseService
  private userService: UserService

  constructor() {
    this.databaseService = new DatabaseService()
    this.userService = new UserService(this.databaseService)
    this.init()
  }

  private async init(): Promise<void> {
    await app.whenReady()
    await this.databaseService.initialize()
    this.createWindow()
    this.setupIpcHandlers()
  }

  private createWindow(): void {
    this.mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      webPreferences: {
        nodeIntegration: false,        // ✅ Security
        contextIsolation: true,        // ✅ Security
        preload: path.join(__dirname, '../preload/preload.js')
      }
    })
  }
}

// ❌ Bad - Everything in main.ts
app.whenReady().then(() => {
  const win = new BrowserWindow({
    webPreferences: {
      nodeIntegration: true,          // ❌ Security risk
      contextIsolation: false         // ❌ Security risk
    }
  })
  // All logic mixed together
})
```

### Service Layer Pattern

```typescript
// ✅ Good - Service with interface
interface IUserService {
  getAll(): Promise<User[]>
  create(userData: CreateUserDto): Promise<User>
  update(id: number, userData: UpdateUserDto): Promise<User>
  delete(id: number): Promise<void>
}

export class UserService implements IUserService {
  private userRepository: Repository<User>

  constructor(private databaseService: DatabaseService) {
    this.userRepository = databaseService.getDataSource().getRepository(User)
  }

  async getAll(): Promise<User[]> {
    try {
      return await this.userRepository.find()
    } catch (error) {
      console.error('Failed to get users:', error)
      throw new Error('Failed to retrieve users')
    }
  }

  async create(userData: CreateUserDto): Promise<User> {
    // Validate input
    if (!userData.name || !userData.email) {
      throw new Error('Name and email are required')
    }

    try {
      const user = this.userRepository.create(userData)
      return await this.userRepository.save(user)
    } catch (error) {
      console.error('Failed to create user:', error)
      throw new Error('Failed to create user')
    }
  }
}

// ❌ Bad - Direct database access in main
ipcMain.handle('get-users', async () => {
  // Direct database queries in main process
  const users = await database.query('SELECT * FROM users')
  return users
})
```

### Database Service

```typescript
// ✅ Good - Proper database service
export class DatabaseService {
  private dataSource: DataSource

  constructor() {
    const dbPath = path.join(app.getPath('userData'), 'database.sqlite')
    
    this.dataSource = new DataSource({
      type: 'better-sqlite3',
      database: dbPath,
      entities: [User],
      synchronize: true,
      logging: false
    })
  }

  async initialize(): Promise<void> {
    try {
      if (!this.dataSource.isInitialized) {
        await this.dataSource.initialize()
        console.log('Database initialized successfully')
      }
    } catch (error) {
      console.error('Database initialization failed:', error)
      throw error
    }
  }

  getDataSource(): DataSource {
    return this.dataSource
  }
}

// ❌ Bad - Global database connection
let db: any
app.whenReady().then(() => {
  db = new Database('database.sqlite')
})
```

## Preload Scripts

### Secure API Exposure

```typescript
// ✅ Good - Secure preload script
import { contextBridge, ipcRenderer } from 'electron'
import { IPC_CHANNELS } from '../shared/constants/ipc-channels'

// Define API interface
interface ElectronAPI {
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
}

// Expose secure API
const electronAPI: ElectronAPI = {
  user: {
    getAll: () => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.GET_USERS),
    create: (userData) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.CREATE_USER, userData),
    update: (id, userData) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.UPDATE_USER, id, userData),
    delete: (id) => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.DELETE_USER, id)
  },
  window: {
    minimize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.MINIMIZE),
    maximize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.MAXIMIZE),
    close: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW.CLOSE)
  }
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)

// ❌ Bad - Exposing entire ipcRenderer
contextBridge.exposeInMainWorld('electronAPI', {
  ipcRenderer: ipcRenderer  // ❌ Security risk
})

// ❌ Bad - No type safety
contextBridge.exposeInMainWorld('electronAPI', {
  getUsers: () => ipcRenderer.invoke('get-users'),  // ❌ Magic strings
  createUser: (data: any) => ipcRenderer.invoke('create-user', data)  // ❌ any type
})
```

### Type Declarations

```typescript
// ✅ Good - Global type declarations
declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}

// ❌ Bad - No type declarations
// Using window.electronAPI without types
```

## IPC Communication

### Channel Constants

```typescript
// ✅ Good - Organized constants
export const IPC_CHANNELS = {
  DATABASE: {
    GET_USERS: 'database:get-users',
    CREATE_USER: 'database:create-user',
    UPDATE_USER: 'database:update-user',
    DELETE_USER: 'database:delete-user'
  },
  WINDOW: {
    MINIMIZE: 'window:minimize',
    MAXIMIZE: 'window:maximize',
    CLOSE: 'window:close'
  },
  APP: {
    GET_VERSION: 'app:get-version',
    QUIT: 'app:quit'
  }
} as const

// ❌ Bad - Magic strings
ipcMain.handle('get-users', handler)
ipcMain.handle('getUserList', handler)  // Inconsistent naming
```

### Handler Organization

```typescript
// ✅ Good - Organized handlers by domain
export class DatabaseHandler {
  constructor(private userService: UserService) {
    this.setupHandlers()
  }

  private setupHandlers(): void {
    ipcMain.handle(IPC_CHANNELS.DATABASE.GET_USERS, this.handleGetUsers.bind(this))
    ipcMain.handle(IPC_CHANNELS.DATABASE.CREATE_USER, this.handleCreateUser.bind(this))
    ipcMain.handle(IPC_CHANNELS.DATABASE.UPDATE_USER, this.handleUpdateUser.bind(this))
    ipcMain.handle(IPC_CHANNELS.DATABASE.DELETE_USER, this.handleDeleteUser.bind(this))
  }

  private async handleGetUsers(): Promise<User[]> {
    try {
      return await this.userService.getAll()
    } catch (error) {
      console.error('IPC Error - Get Users:', error)
      throw error
    }
  }

  private async handleCreateUser(_event: any, userData: CreateUserDto): Promise<User> {
    try {
      // Validate input
      if (!userData || typeof userData !== 'object') {
        throw new Error('Invalid user data')
      }
      
      return await this.userService.create(userData)
    } catch (error) {
      console.error('IPC Error - Create User:', error)
      throw error
    }
  }
}

// ❌ Bad - All handlers in main.ts
ipcMain.handle('get-users', async () => {
  // Handler logic directly in main
})
ipcMain.handle('create-user', async (event, data) => {
  // No validation, no error handling
  return await userService.create(data)
})
```

### Input Validation

```typescript
// ✅ Good - Proper validation
private async handleUpdateUser(
  _event: any, 
  id: number, 
  userData: UpdateUserDto
): Promise<User> {
  try {
    // Validate ID
    if (!id || typeof id !== 'number' || id <= 0) {
      throw new Error('Invalid user ID')
    }

    // Validate user data
    if (!userData || typeof userData !== 'object') {
      throw new Error('Invalid user data')
    }

    // Validate required fields
    if (userData.email && !this.isValidEmail(userData.email)) {
      throw new Error('Invalid email format')
    }

    return await this.userService.update(id, userData)
  } catch (error) {
    console.error('IPC Error - Update User:', error)
    throw error
  }
}

private isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// ❌ Bad - No validation
private async handleUpdateUser(_event: any, id: any, userData: any): Promise<User> {
  return await this.userService.update(id, userData)  // ❌ No validation
}
```

## Renderer Process

### Component Structure

```typescript
// ✅ Good - Structured React component
interface UserFormProps {
  onSubmit: (userData: CreateUserDto | UpdateUserDto) => void
  onCancel: () => void
  initialData?: User
}

export const UserForm: React.FC<UserFormProps> = ({ 
  onSubmit, 
  onCancel, 
  initialData 
}) => {
  // 1. Hooks
  const { t } = useTranslation()
  const [formData, setFormData] = useState<FormData>({
    name: initialData?.name || '',
    email: initialData?.email || '',
    age: initialData?.age?.toString() || ''
  })

  // 2. Event handlers
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    
    const userData = {
      name: formData.name,
      email: formData.email,
      age: formData.age ? parseInt(formData.age) : undefined
    }

    onSubmit(userData)
    onCancel()
    setFormData({ name: '', email: '', age: '' })
  }, [formData, onSubmit, onCancel])

  const handleInputChange = useCallback((field: keyof FormData) => 
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({ ...prev, [field]: e.target.value }))
    }, []
  )

  // 3. Effects
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        email: initialData.email,
        age: initialData.age?.toString() || ''
      })
    }
  }, [initialData])

  // 4. Render
  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initialData ? t('editUser') : t('addUser')}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Form content */}
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ❌ Bad - Unstructured component
export const UserForm = ({ onSubmit, onCancel, initialData }: any) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  
  return (
    <div>
      <form onSubmit={(e) => {
        e.preventDefault()
        onSubmit({ name, email })  // ❌ No validation
      }}>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit">Save</button>
      </form>
    </div>
  )
}
```

### API Calls

```typescript
// ✅ Good - Proper error handling
const loadUsers = async () => {
  try {
    if (!window.electronAPI) {
      console.error('electronAPI not available')
      return
    }
    
    const users = await window.electronAPI.user.getAll()
    setUsers(users)
  } catch (error) {
    console.error('Failed to load users:', error)
    // Show user-friendly error message
    setError(t('errors.loadUsersFailed'))
  }
}

const handleCreateUser = async (userData: CreateUserDto) => {
  try {
    if (!window.electronAPI) return
    
    await window.electronAPI.user.create(userData)
    await loadUsers() // Refresh list
    setError(null)
  } catch (error) {
    console.error('Failed to create user:', error)
    setError(t('errors.createUserFailed'))
  }
}

// ❌ Bad - No error handling
const loadUsers = async () => {
  const users = await window.electronAPI.user.getAll()  // ❌ No error handling
  setUsers(users)
}
```

## TypeScript Standards

### Interface Definitions

```typescript
// ✅ Good - Explicit interfaces
interface CreateUserDto {
  name: string
  email: string
  age?: number
}

interface UpdateUserDto {
  name?: string
  email?: string
  age?: number
}

interface User {
  id: number
  name: string
  email: string
  age?: number
}

// ❌ Bad - Using any
interface UserData {
  [key: string]: any  // ❌ Loses type safety
}
```

### Generic Constraints

```typescript
// ✅ Good - Proper generics
interface Repository<T extends { id: number }> {
  findById(id: number): Promise<T | null>
  create(data: Omit<T, 'id'>): Promise<T>
  update(id: number, data: Partial<Omit<T, 'id'>>): Promise<T>
  delete(id: number): Promise<void>
}

// ❌ Bad - No constraints
interface Repository<T> {
  findById(id: any): Promise<any>  // ❌ No type safety
}
```

## Error Handling

### Service Layer Errors

```typescript
// ✅ Good - Structured error handling
export class UserService {
  async create(userData: CreateUserDto): Promise<User> {
    try {
      // Validate input
      if (!userData.name?.trim()) {
        throw new ValidationError('Name is required')
      }
      
      if (!this.isValidEmail(userData.email)) {
        throw new ValidationError('Invalid email format')
      }

      const user = this.userRepository.create(userData)
      return await this.userRepository.save(user)
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error // Re-throw validation errors
      }
      
      console.error('Database error creating user:', error)
      throw new DatabaseError('Failed to create user')
    }
  }
}

// Custom error classes
export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
  }
}

export class DatabaseError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'DatabaseError'
  }
}

// ❌ Bad - Generic error handling
async create(userData: any): Promise<any> {
  try {
    return await this.userRepository.save(userData)
  } catch (error) {
    throw error  // ❌ No context or classification
  }
}
```

## Security Standards

### Input Sanitization

```typescript
// ✅ Good - Input sanitization
private sanitizeUserInput(userData: CreateUserDto): CreateUserDto {
  return {
    name: userData.name?.trim().substring(0, 100) || '',
    email: userData.email?.trim().toLowerCase().substring(0, 255) || '',
    age: userData.age && userData.age > 0 && userData.age < 150 ? userData.age : undefined
  }
}

// ✅ Good - SQL injection prevention (TypeORM handles this)
async findByEmail(email: string): Promise<User | null> {
  return await this.userRepository.findOne({ 
    where: { email } // ✅ TypeORM parameterized query
  })
}

// ❌ Bad - Raw SQL (if used)
async findByEmail(email: string): Promise<User | null> {
  const query = `SELECT * FROM users WHERE email = '${email}'`  // ❌ SQL injection risk
  return await this.dataSource.query(query)
}
```

### Content Security Policy

```html
<!-- ✅ Good - Secure CSP -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' data:; 
               font-src 'self';" />
```

### Window Configuration

```typescript
// ✅ Good - Secure window configuration
new BrowserWindow({
  webPreferences: {
    nodeIntegration: false,           // ✅ Disable Node.js in renderer
    contextIsolation: true,           // ✅ Enable context isolation
    enableRemoteModule: false,        // ✅ Disable remote module
    allowRunningInsecureContent: false, // ✅ Block insecure content
    experimentalFeatures: false,      // ✅ Disable experimental features
    preload: path.join(__dirname, 'preload.js')
  }
})

// ❌ Bad - Insecure configuration
new BrowserWindow({
  webPreferences: {
    nodeIntegration: true,            // ❌ Security risk
    contextIsolation: false,          // ❌ Security risk
    enableRemoteModule: true          // ❌ Security risk
  }
})
```

---

## Summary Checklist

### ✅ Main Process
- [ ] Application class structure
- [ ] Service layer with interfaces
- [ ] Proper dependency injection
- [ ] Database service initialization
- [ ] Secure window configuration

### ✅ Preload Scripts
- [ ] contextBridge.exposeInMainWorld usage
- [ ] Type-safe API definitions
- [ ] No direct ipcRenderer exposure
- [ ] Input validation

### ✅ IPC Communication
- [ ] Constant channel names
- [ ] Organized handlers by domain
- [ ] Proper error handling
- [ ] Input validation and sanitization

### ✅ Renderer Process
- [ ] Structured React components
- [ ] Proper hook usage
- [ ] Error handling for API calls
- [ ] Type-safe component props

### ✅ Security
- [ ] Context isolation enabled
- [ ] Input sanitization
- [ ] Content Security Policy
- [ ] No sensitive data exposure