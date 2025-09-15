# Electron Emerald - Best Practices Guide

## Table of Contents

- [Project Structure](#project-structure)
- [Architecture Principles](#architecture-principles)
- [Code Organization](#code-organization)
- [TypeScript Guidelines](#typescript-guidelines)
- [IPC Communication](#ipc-communication)
- [Database Management](#database-management)
- [UI/UX Guidelines](#uiux-guidelines)
- [Internationalization](#internationalization)
- [Testing Strategy](#testing-strategy)
- [Security Practices](#security-practices)
- [Performance Optimization](#performance-optimization)
- [Development Workflow](#development-workflow)

## Project Structure

### Directory Organization

```
src/
├── main/                 # Electron main process
│   ├── ipc/             # IPC handlers (separated by domain)
│   │   ├── handlers/    # Individual handler classes
│   │   └── ipc-manager.ts
│   ├── services/        # Business logic services
│   └── main.ts          # Application entry point
├── preload/             # Secure IPC bridge
├── renderer/            # React frontend
│   └── src/
│       ├── components/  # Reusable UI components
│       │   └── ui/      # shadcn/ui components
│       ├── i18n/        # Internationalization
│       ├── lib/         # Utility functions
│       └── App.tsx      # Main application component
└── shared/              # Shared code between processes
    ├── constants/       # Application constants
    ├── entities/        # TypeORM entities
    └── types/           # TypeScript interfaces
```

### Best Practices:

- **Separation of Concerns**: Each directory has a single responsibility
- **Shared Code**: Common types and entities in `shared/` folder
- **Process Isolation**: Clear boundaries between main, preload, and renderer
- **Domain-Driven**: Group related functionality together

## Architecture Principles

### SOLID Principles Implementation

#### 1. Single Responsibility Principle (SRP)

```typescript
//  Each service has one responsibility
export class UserService implements IUserService {
  // Only handles user-related operations
}

export class DatabaseService {
  // Only handles database connection and configuration
}
```

#### 2. Open/Closed Principle (OCP)

```typescript
//  Open for extension, closed for modification
interface IUserRepository {
  findAll(): Promise<User[]>
  create(userData: CreateUserDto): Promise<User>
}

// Can extend without modifying existing code
class CachedUserRepository implements IUserRepository {
  // Add caching functionality
}
```

#### 3. Liskov Substitution Principle (LSP)

```typescript
//  Implementations can be substituted
class Application {
  constructor(private userService: IUserService) {}
  // Works with any IUserService implementation
}
```

#### 4. Interface Segregation Principle (ISP)

```typescript
//  Small, focused interfaces
interface IUserRepository {
  findAll(): Promise<User[]>
  create(userData: CreateUserDto): Promise<User>
}

interface IUserValidator {
  validateEmail(email: string): boolean
  validateAge(age: number): boolean
}
```

#### 5. Dependency Inversion Principle (DIP)

```typescript
//  Depend on abstractions, not concretions
class UserService {
  constructor(private databaseService: DatabaseService) {
    // Inject dependencies through constructor
  }
}
```

## Code Organization

### File Naming Conventions

- **PascalCase**: Components, Classes, Interfaces (`UserService.ts`, `App.tsx`)
- **camelCase**: Functions, variables (`loadUsers`, `userData`)
- **kebab-case**: File names for constants (`ipc-channels.ts`)
- **UPPER_SNAKE_CASE**: Constants (`IPC_CHANNELS`)

### Import Organization

```typescript
// 1. Node modules
import React from 'react'
import { ipcMain } from 'electron'

// 2. Internal modules (absolute paths)
import { UserService } from './services/UserService'
import { IPC_CHANNELS } from '../shared/constants/ipc-channels'

// 3. Relative imports
import { Button } from './ui/button'
```

### Component Structure

```typescript
// component structure
interface ComponentProps {
  // Props interface first
}

export const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // 1. Hooks
  const [state, setState] = useState()
  const { t } = useTranslation()

  // 2. Event handlers
  const handleClick = () => {}

  // 3. Effects
  useEffect(() => {}, [])

  // 4. Render
  return <div>...</div>
}
```

## TypeScript Guidelines

### Type Definitions

```typescript
//  Explicit interfaces
interface CreateUserDto {
  name: string
  email: string
  age?: number
}

//  Use const assertions for constants
export const IPC_CHANNELS = {
  DATABASE: {
    GET_USERS: 'database:get-users',
  },
} as const

//  Generic constraints
interface Repository<T extends { id: number }> {
  findById(id: number): Promise<T>
}
```

### Error Handling

```typescript
//  Proper error handling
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
    // Handle error appropriately
  }
}
```

## IPC Communication

### Channel Organization

```typescript
//  Organized channel constants
export const IPC_CHANNELS = {
  DATABASE: {
    GET_USERS: 'database:get-users',
    CREATE_USER: 'database:create-user',
  },
  WINDOW: {
    MINIMIZE: 'window:minimize',
    MAXIMIZE: 'window:maximize',
  },
} as const
```

### Handler Separation

```typescript
//  Separate handlers by domain
export class DatabaseHandler {
  constructor(private userService: UserService) {
    this.setupHandlers()
  }

  private setupHandlers(): void {
    ipcMain.handle(IPC_CHANNELS.DATABASE.GET_USERS, () =>
      this.userService.getAll()
    )
  }
}
```

### Security Best Practices

```typescript
//  Secure preload script
const electronAPI = {
  user: {
    getAll: () => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.GET_USERS),
    // Only expose necessary methods
  },
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)
```

## Database Management

### Entity Design

```typescript
//  Clean entity with decorators
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number

  @Column()
  name!: string

  @Column()
  email!: string

  @Column({ nullable: true })
  age?: number
}
```

### Service Layer

```typescript
//  Service with proper error handling
export class UserService implements IUserService {
  private userRepository: Repository<User>

  async create(userData: CreateUserDto): Promise<User> {
    const user = this.userRepository.create(userData)
    return this.userRepository.save(user)
  }
}
```

## UI/UX Guidelines

### Component Composition

```typescript
//  Composable components
<Dialog open={isOpen} onOpenChange={onClose}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>{title}</DialogTitle>
    </DialogHeader>
    <form onSubmit={handleSubmit}>
      {/* Form content */}
    </form>
  </DialogContent>
</Dialog>
```

### Styling Best Practices

```typescript
//  Utility-first with semantic classes
<Button
  className="flex items-center gap-2"
  variant="outline"
  size="sm"
>
  <Edit className="h-4 w-4" />
  {t('edit')}
</Button>
```

## Internationalization

### Translation Keys

```json
//  Hierarchical structure
{
  "user": {
    "title": "User Management",
    "actions": {
      "create": "Create User",
      "edit": "Edit User",
      "delete": "Delete User"
    }
  }
}
```

### Usage in Components

```typescript
//  Consistent translation usage
const { t } = useTranslation()

return (
  <Button onClick={handleCreate}>
    {t('user.actions.create')}
  </Button>
)
```

## Testing Strategy

### Component Testing

```typescript
//  Test with proper mocks
describe('App', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'electronAPI', {
      value: {
        user: {
          getAll: () => Promise.resolve([]),
        }
      }
    })
  })

  it('renders title', () => {
    render(<App />)
    expect(screen.getByText('User Management')).toBeInTheDocument()
  })
})
```

### Service Testing

```typescript
//  Unit test with dependency injection
describe('UserService', () => {
  let userService: UserService
  let mockRepository: jest.Mocked<Repository<User>>

  beforeEach(() => {
    mockRepository = createMockRepository()
    userService = new UserService(mockRepository)
  })
})
```

## Security Practices

### Context Isolation

```typescript
//  Secure window configuration
new BrowserWindow({
  webPreferences: {
    nodeIntegration: false, // Disable Node.js in renderer
    contextIsolation: true, // Enable context isolation
    preload: path.join(__dirname, 'preload.js'),
  },
})
```

### Input Validation

```typescript
//  Validate all inputs
const handleSubmit = (userData: CreateUserDto) => {
  if (!userData.name || !userData.email) {
    throw new Error('Name and email are required')
  }

  if (!isValidEmail(userData.email)) {
    throw new Error('Invalid email format')
  }
}
```

## Performance Optimization

### Database Queries

```typescript
//  Efficient queries
async getUsers(): Promise<User[]> {
  return this.userRepository.find({
    select: ['id', 'name', 'email'], // Only select needed fields
    order: { name: 'ASC' }
  })
}
```

### React Optimization

```typescript
//  Memoization for expensive operations
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data)
}, [data])

//  Callback memoization
const handleClick = useCallback(() => {
  onItemClick(item.id)
}, [item.id, onItemClick])
```

## Development Workflow

### Git Workflow

```bash
#  Feature branch workflow
git checkout -b feature/user-management
git add .
git commit -m "feat: add user CRUD operations"
git push origin feature/user-management
```

### Commit Messages

```
feat: add user management functionality
fix: resolve database connection issue
docs: update API documentation
style: format code with prettier
refactor: extract user service logic
test: add user service unit tests
```

### Code Quality Tools

```json
//  Automated quality checks
{
  "scripts": {
    "lint": "eslint . --ext ts,tsx",
    "lint:fix": "eslint . --ext ts,tsx --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx}\"",
    "test": "vitest"
  }
}
```

### Pre-commit Hooks

```json
//  Automated checks before commit
{
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"]
  }
}
```

## Build and Deployment

### Environment Configuration

```typescript
//  Environment-based configuration
const isDev = !app.isPackaged

if (isDev) {
  mainWindow.loadURL('http://localhost:5173')
  mainWindow.webContents.openDevTools()
} else {
  mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
}
```

### Asset Management

```typescript
//  Proper asset handling in Vite
export default defineConfig({
  base: './',
  build: {
    outDir: '../../dist/renderer',
    rollupOptions: {
      output: {
        assetFileNames: '[name].[ext]',
        chunkFileNames: '[name].js',
        entryFileNames: '[name].js',
      },
    },
  },
})
```

## Monitoring and Logging

### Error Tracking

```typescript
//  Comprehensive error logging
try {
  await this.userService.create(userData)
} catch (error) {
  console.error('Failed to create user:', {
    error: error.message,
    userData,
    timestamp: new Date().toISOString(),
  })
  throw error
}
```

### Performance Monitoring

```typescript
//  Performance tracking
const startTime = performance.now()
const users = await this.loadUsers()
const endTime = performance.now()
console.log(`Loading users took ${endTime - startTime} milliseconds`)
```

## Conclusion

This best practices guide ensures:

- **Maintainable Code**: Clear structure and separation of concerns
- **Type Safety**: Comprehensive TypeScript usage
- **Security**: Proper Electron security practices
- **Performance**: Optimized database and React patterns
- **Quality**: Automated testing and code quality tools
- **Scalability**: Architecture that grows with the application

Follow these practices to maintain code quality and ensure the long-term success of the Electron Emerald project.
