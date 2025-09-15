# Architecture Design Document

## Overview

Emerald Arc is a desktop application built using Electron, React, TypeScript, and SQLite. The architecture follows SOLID principles with clear separation of concerns between the main process (Node.js) and renderer process (React).

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Emerald Arc Application                   │
├─────────────────────────────────────────────────────────────┤
│  Renderer Process (React)    │    Main Process (Node.js)    │
│  ┌─────────────────────────┐ │ ┌─────────────────────────┐   │
│  │     Presentation        │ │ │      Business Logic     │   │
│  │  ┌─────────────────────┐│ │ │┌─────────────────────┐  │   │
│  │  │   React Components  ││ │ ││     Services        │  │   │
│  │  │   - UserList        ││ │ ││   - UserService     │  │   │
│  │  │   - UserForm        ││ │ ││   - ValidationService│  │   │
│  │  └─────────────────────┘│ │ │└─────────────────────┘  │   │
│  │  ┌─────────────────────┐│ │ │┌─────────────────────┐  │   │
│  │  │   Custom Hooks      ││ │ ││   IPC Handlers      │  │   │
│  │  │   - useUsers        ││ │ ││   - userHandlers    │  │   │
│  │  └─────────────────────┘│ │ │└─────────────────────┘  │   │
│  │  ┌─────────────────────┐│ │ │┌─────────────────────┐  │   │
│  │  │   Services          ││ │ ││   Data Access       │  │   │
│  │  │   - UserService     ││ │ ││   - UserRepository  │  │   │
│  │  └─────────────────────┘│ │ │└─────────────────────┘  │   │
│  └─────────────────────────┘ │ │┌─────────────────────┐  │   │
│                              │ ││   Database          │  │   │
│                              │ ││   - SQLite          │  │   │
│                              │ │└─────────────────────┘  │   │
│  ┌─────────────────────────┐ │                         │   │
│  │    IPC Communication   │◄┼─┤                         │   │
│  └─────────────────────────┘ │                         │   │
└─────────────────────────────────────────────────────────────┘
```

## Technology Stack

### Core Technologies
- **Electron 26.2.1**: Desktop application framework
- **React 18.2.0**: UI library for renderer process
- **TypeScript 5.2.2**: Type-safe JavaScript
- **Vite 4.4.9**: Build tool and development server
- **SQLite (better-sqlite3)**: Local database

### UI & Styling
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **React i18next**: Internationalization

### Development Tools
- **ESLint**: Code linting
- **Jest**: Unit testing
- **Husky**: Git hooks
- **Prettier**: Code formatting

## Project Structure

### Root Directory Structure
```
emerald-arc/
├── .github/                    # GitHub templates and workflows
│   ├── ISSUE_TEMPLATE/        # Issue templates
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── PULL_REQUEST_TEMPLATE/ # PR templates
│   │   ├── feature.md
│   │   └── bugfix.md
│   └── pull_request_template.md
├── .husky/                    # Git hooks
│   └── pre-commit
├── docs/                      # Documentation
│   ├── ARCHITECTURE.md
│   ├── BEST_PRACTICES.md
│   ├── CODE_REVIEW_CHECKLIST.md
│   ├── CONTRIBUTING.md
│   └── GIT_GUIDELINES.md
├── electron/                  # Main process (Node.js)
│   ├── database/             # Data access layer
│   │   ├── Database.ts       # SQLite connection management
│   │   └── UserRepository.ts # User data operations
│   ├── interfaces/           # Type definitions
│   │   └── IUser.ts         # User interfaces
│   ├── ipc/                 # IPC communication
│   │   └── userHandlers.ts  # User-related IPC handlers
│   ├── services/            # Business logic
│   │   └── UserService.ts   # User business operations
│   ├── main.ts              # Main process entry point
│   └── preload.ts           # Preload script for security
├── src/                      # Renderer process (React)
│   ├── components/          # React components
│   │   ├── UserForm.tsx     # User creation/editing form
│   │   └── UserList.tsx     # User list and management
│   ├── hooks/               # Custom React hooks
│   │   └── useUsers.ts      # User state management
│   ├── i18n/                # Internationalization
│   │   ├── locales/         # Translation files
│   │   │   ├── en.json      # English translations
│   │   │   └── es.json      # Spanish translations
│   │   └── index.ts         # i18n configuration
│   ├── services/            # Frontend services
│   │   └── UserService.ts   # IPC communication wrapper
│   ├── types/               # TypeScript definitions
│   │   ├── global.d.ts      # Global type declarations
│   │   └── User.ts          # User type definitions
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Root React component
│   ├── main.tsx             # React entry point
│   └── index.css            # Global styles
├── tests/                    # Test files
│   ├── unit/                # Unit tests
│   ├── integration/         # Integration tests
│   ├── UserService.test.ts  # Service tests
│   └── setup.ts             # Test configuration
├── dist/                     # Compiled output
│   ├── electron/            # Compiled main process
│   └── renderer/            # Compiled renderer process
├── release/                  # Built application packages
├── node_modules/            # Dependencies
├── .commitlintrc.json       # Commit message linting
├── .eslintrc.json           # ESLint configuration
├── .gitignore               # Git ignore rules
├── index.html               # HTML template
├── jest.config.js           # Jest testing configuration
├── package.json             # Project configuration
├── postcss.config.js        # PostCSS configuration
├── README.md                # Project documentation
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript config (renderer)
├── tsconfig.main.json       # TypeScript config (main)
├── tsconfig.node.json       # TypeScript config (Vite)
└── vite.config.ts           # Vite configuration
```

### Main Process Structure (`electron/`)
```
electron/
├── database/                 # Data Access Layer
│   ├── Database.ts          # Singleton database connection
│   │                        # - SQLite initialization
│   │                        # - Table creation
│   │                        # - Connection management
│   └── UserRepository.ts    # Repository pattern implementation
│                            # - CRUD operations
│                            # - Data mapping
│                            # - Query execution
├── interfaces/              # Type Definitions
│   └── IUser.ts            # User-related interfaces
│                           # - IUser entity
│                           # - IUserRepository contract
├── ipc/                    # IPC Communication Layer
│   └── userHandlers.ts     # IPC message handlers
│                           # - Route IPC calls to services
│                           # - Error handling
│                           # - Response formatting
├── services/               # Business Logic Layer
│   └── UserService.ts      # User business operations
│                           # - Data validation
│                           # - Business rules
│                           # - Service orchestration
├── main.ts                 # Application entry point
│                           # - Window management
│                           # - App lifecycle
│                           # - IPC setup
└── preload.ts              # Security bridge
                            # - Context bridge
                            # - API exposure
                            # - Security enforcement
```

### Renderer Process Structure (`src/`)
```
src/
├── components/              # UI Components
│   ├── UserForm.tsx        # Modal form component
│   │                       # - Form validation
│   │                       # - User input handling
│   │                       # - Radix UI integration
│   └── UserList.tsx        # Main list component
│                           # - Data display
│                           # - CRUD operations
│                           # - State management
├── hooks/                  # Custom React Hooks
│   └── useUsers.ts         # User state management
│                           # - Data fetching
│                           # - State updates
│                           # - Error handling
├── i18n/                   # Internationalization
│   ├── locales/           # Translation files
│   │   ├── en.json        # English translations
│   │   └── es.json        # Spanish translations
│   └── index.ts           # i18n configuration
│                          # - Language setup
│                          # - Resource loading
├── services/              # Frontend Services
│   └── UserService.ts     # IPC communication wrapper
│                          # - API abstraction
│                          # - Error handling
│                          # - Type safety
├── types/                 # Type Definitions
│   ├── global.d.ts        # Global declarations
│   │                      # - Window extensions
│   │                      # - Electron API types
│   └── User.ts            # User entity types
├── utils/                 # Utility Functions
├── App.tsx                # Root component
│                          # - Global state
│                          # - Route management
├── main.tsx               # React entry point
│                          # - App initialization
│                          # - DOM mounting
└── index.css              # Global styles
                           # - Tailwind imports
                           # - Base styles
```

### Configuration Files Structure
```
Configuration Files:
├── .commitlintrc.json       # Commit message standards
├── .eslintrc.json          # Code linting rules
├── jest.config.js          # Testing configuration
├── postcss.config.js       # CSS processing
├── tailwind.config.js      # Utility CSS framework
├── tsconfig.json           # TypeScript (renderer)
├── tsconfig.main.json      # TypeScript (main process)
├── tsconfig.node.json      # TypeScript (Vite)
└── vite.config.ts          # Build tool configuration
```

### Build Output Structure (`dist/`)
```
dist/
├── electron/               # Compiled main process
│   ├── database/          # Compiled data layer
│   ├── interfaces/        # Compiled interfaces
│   ├── ipc/              # Compiled IPC handlers
│   ├── services/         # Compiled services
│   ├── main.js           # Main process entry
│   └── preload.js        # Preload script
└── renderer/             # Compiled renderer
    ├── assets/           # Static assets
    ├── index.html        # HTML template
    └── *.js             # Bundled React app
```

### Documentation Structure (`docs/`)
```
docs/
├── ARCHITECTURE.md         # System architecture
├── BEST_PRACTICES.md       # Development guidelines
├── CODE_REVIEW_CHECKLIST.md # Review standards
├── CONTRIBUTING.md         # Contribution guide
└── GIT_GUIDELINES.md       # Git workflow
```

### Testing Structure (`tests/`)
```
tests/
├── unit/                   # Unit tests
│   ├── services/          # Service layer tests
│   ├── repositories/      # Data layer tests
│   └── components/        # Component tests
├── integration/           # Integration tests
│   └── ipc/              # IPC # Architecture Overview

## System Architecture

Electron Emerald follows a modern, secure, and maintainable architecture built on React 19, TypeScript, and Electron with SOLID principles.

## Project Structure

```
src/
├── main/                 # Electron main process (Node.js)
│   ├── ipc/             # IPC communication layer
│   │   ├── handlers/    # Domain-specific IPC handlers
│   │   │   ├── database.handler.ts
│   │   │   └── window.handler.ts
│   │   └── ipc-manager.ts
│   ├── services/        # Business logic services
│   │   ├── DatabaseService.ts
│   │   └── UserService.ts
│   └── main.ts          # Application entry point
├── preload/             # Secure IPC bridge
│   └── preload.ts       # Context bridge implementation
├── renderer/            # React frontend
│   └── src/
│       ├── components/  # React components
│       │   ├── ui/      # shadcn/ui components
│       │   ├── UserForm.tsx
│       │   ├── UserList.tsx
│       │   └── LanguageSelector.tsx
│       ├── i18n/        # Internationalization
│       │   ├── locales/
│       │   │   ├── en.json
│       │   │   └── es.json
│       │   └── index.ts
│       ├── lib/         # Utility functions
│       │   └── utils.ts
│       └── App.tsx      # Main React component
└── shared/              # Shared code between processes
    ├── constants/       # Application constants
    │   └── ipc-channels.ts
    ├── entities/        # TypeORM entities
    │   └── User.ts
    └── types/           # TypeScript interfaces
        └── index.ts
```

## Architectural Patterns

### 1. SOLID Principles Implementation

**Single Responsibility Principle (SRP)**
- Each service handles one domain (UserService, DatabaseService)
- Components have single UI responsibility
- IPC handlers separated by domain

**Open/Closed Principle (OCP)**
- Services implement interfaces for extensibility
- Plugin-ready architecture
- Component composition over inheritance

**Liskov Substitution Principle (LSP)**
- Interface implementations are interchangeable
- Service abstractions allow different implementations

**Interface Segregation Principle (ISP)**
- Small, focused interfaces (IUserService)
- Specific IPC channel groupings
- Minimal component props

**Dependency Inversion Principle (DIP)**
- Services depend on abstractions
- Dependency injection in constructors
- Loose coupling between layers

### 2. Layered Architecture

```
┌─────────────────────────────────────────┐
│        Presentation Layer              │
│   (React 19 + shadcn/ui + Tailwind)   │
├─────────────────────────────────────────┤
│         IPC Bridge Layer              │
│      (Preload + Context Bridge)       │
├─────────────────────────────────────────┤
│         Service Layer                │
│    (Business Logic + Validation)     │
├─────────────────────────────────────────┤
│        Data Access Layer             │
│         (TypeORM + Entities)         │
├─────────────────────────────────────────┤
│         Database Layer               │
│        (better-sqlite3)              │
└─────────────────────────────────────────┘
```

### 3. Current Technology Stack

**Frontend (Renderer Process)**
- **React 19** - Latest React with new features
- **TypeScript 5.7** - Type safety and modern JS features
- **Tailwind CSS 3.4** - Utility-first styling
- **shadcn/ui** - Modern component library
- **react-i18next** - Internationalization (English/Spanish)
- **Vite 7** - Fast build tool and dev server

**Backend (Main Process)**
- **Electron 33** - Desktop application framework
- **Node.js** - Runtime environment
- **TypeORM 0.3** - Database ORM
- **better-sqlite3 11** - SQLite database driver
- **reflect-metadata** - Decorator support

**Development & Testing**
- **Vitest 2.1** - Testing framework
- **React Testing Library** - Component testing
- **ESLint 9** - Code linting
- **Prettier 3.3** - Code formatting
- **Husky 9** - Git hooks
- **electron-builder 25** - Application packaging

## Process Architecture

### Main Process (Node.js)
**Responsibilities:**
- Application lifecycle management
- Secure window creation with context isolation
- Database operations via TypeORM
- IPC communication handling
- Business logic execution
- Security enforcement

**Current Implementation:**
```typescript
class Application {
  private mainWindow: BrowserWindow | null = null
  private databaseService: DatabaseService
  private userService: UserService
  private ipcManager: IpcManager

  constructor() {
    this.databaseService = new DatabaseService()
    this.userService = new UserService(this.databaseService)
    this.init()
  }
}
```

**Components:**
- **Main Entry Point** (`main/main.ts`)
- **IPC Manager** (`main/ipc/ipc-manager.ts`)
- **IPC Handlers** (`main/ipc/handlers/`)
- **Services** (`main/services/UserService.ts`, `DatabaseService.ts`)
- **Database Connection** (TypeORM DataSource)

### Renderer Process (React)
**Responsibilities:**
- Modern React 19 UI rendering
- User interaction handling with TypeScript
- Local state management with hooks
- Secure IPC communication via electronAPI
- Client-side form validation
- Internationalization support

**Current Implementation:**
```typescript
// Main App component structure
function App() {
  const { t } = useTranslation()
  const [users, setUsers] = useState<User[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | undefined>()

  // Secure API calls
  const loadUsers = async () => {
    if (!window.electronAPI) return
    const users = await window.electronAPI.user.getAll()
    setUsers(users)
  }
}
```

**Components:**
- **Main App** (`renderer/src/App.tsx`)
- **UI Components** (`renderer/src/components/`)
  - UserList, UserForm, LanguageSelector
- **shadcn/ui Components** (`renderer/src/components/ui/`)
- **Internationalization** (`renderer/src/i18n/`)
- **Utilities** (`renderer/src/lib/utils.ts`)

### Preload Script
**Responsibilities:**
- Secure API exposure via contextBridge
- Type-safe IPC method wrapping
- Security boundary enforcement

**Current Implementation:**
```typescript
// Secure API exposure
const electronAPI = {
  user: {
    getAll: () => ipcRenderer.invoke(IPC_CHANNELS.DATABASE.GET_USERS),
    create: (userData: CreateUserDto) => 
      ipcRenderer.invoke(IPC_CHANNELS.DATABASE.CREATE_USER, userData),
    update: (id: number, userData: UpdateUserDto) => 
      ipcRenderer.invoke(IPC_CHANNELS.DATABASE.UPDATE_USER, id, userData),
    delete: (id: number) => 
      ipcRenderer.invoke(IPC_CHANNELS.DATABASE.DELETE_USER, id)
  }
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)
```

## Data Flow

### Current User Management Flow
```
1. User interacts with UserForm (shadcn/ui components)
2. Form validation with TypeScript types
3. App component calls handleCreateUser
4. electronAPI.user.create called via contextBridge
5. IPC message sent to main process
6. DatabaseHandler receives IPC call
7. UserService validates and processes data
8. TypeORM saves to better-sqlite3 database
9. Result returned through secure IPC
10. React state updated, UI re-renders
11. Toast notification shown (shadcn/ui)
```

### Current Data Flow Diagram
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   UserForm  │───▶│ App.tsx     │───▶│electronAPI  │
│(shadcn/ui)  │    │(React 19)   │    │(contextBridge)│
└─────────────┘    └─────────────┘    └─────────────┘
                                              │
                                              ▼
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│better-sqlite3│◀──│  TypeORM    │◀───│ UserService │
│ (Database)  │    │ (DataSource)│    │   (Main)    │
└─────────────┘    └─────────────┘    └─────────────┘
                                              ▲
                                              │
                                    ┌─────────────┐
                                    │DatabaseHandler│
                                    │ (IPC Layer) │
                                    └─────────────┘
```

## Security Architecture

### Current Security Implementation

**Process Isolation (Implemented)**
```typescript
// Secure BrowserWindow configuration
new BrowserWindow({
  webPreferences: {
    nodeIntegration: false,        // ✓ Implemented
    contextIsolation: true,        // ✓ Implemented
    preload: path.join(__dirname, '../preload/preload.js')
  }
})
```

**Content Security Policy (Implemented)**
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' data:; 
               font-src 'self';" />
```

**IPC Security (Implemented)**
```typescript
// Type-safe IPC channels
export const IPC_CHANNELS = {
  DATABASE: {
    GET_USERS: 'database:get-users',
    CREATE_USER: 'database:create-user',
    UPDATE_USER: 'database:update-user',
    DELETE_USER: 'database:delete-user'
  }
} as const

// Secure API exposure
contextBridge.exposeInMainWorld('electronAPI', electronAPI)
```

**Input Validation (Implemented)**
- **TypeScript Types**: Compile-time type checking
- **React Form Validation**: Client-side validation
- **Service Layer Validation**: Server-side business rules
- **TypeORM**: Database schema constraints

## Database Architecture

### Schema Design
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Connection Management
- **Singleton Pattern**: Single database connection
- **Connection Pooling**: Managed by better-sqlite3
- **Error Handling**: Graceful connection failures
- **Migrations**: Schema versioning support

## Component Architecture

### React Component Hierarchy
```
App
├── UserList
│   ├── UserForm (Modal)
│   └── Toast (Notifications)
└── LanguageSwitcher (Future)
```

### Component Responsibilities
- **App**: Root component, global state
- **UserList**: User management interface
- **UserForm**: User creation/editing
- **Custom Hooks**: Reusable state logic

## State Management

### Local State Pattern
```typescript
const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // CRUD operations
  return { users, loading, error, createUser, updateUser, deleteUser };
};
```

### State Flow
1. **Local Component State**: Form inputs, UI state
2. **Custom Hooks**: Business logic state
3. **IPC Communication**: Data persistence
4. **Database**: Single source of truth

## Error Handling Architecture

### Error Boundaries
```typescript
// Service Layer Error Handling
try {
  return await this.userRepository.create(userData);
} catch (error) {
  throw new Error(`Failed to create user: ${error.message}`);
}
```

### Error Propagation
1. **Database Errors**: Caught in repository
2. **Service Errors**: Wrapped with context
3. **IPC Errors**: Handled in handlers
4. **UI Errors**: Displayed to user

## Testing Architecture

### Testing Strategy
- **Unit Tests**: Services, repositories, utilities
- **Integration Tests**: IPC communication
- **Component Tests**: React components
- **E2E Tests**: Full user workflows (future)

### Test Structure
```
tests/
├── unit/
│   ├── services/
│   ├── repositories/
│   └── components/
├── integration/
│   └── ipc/
└── setup.ts
```

## Build Architecture

### Development Build
```
Source (TypeScript) → Compilation → Development Server
├── Main Process: tsc → dist/electron/
├── Renderer: Vite → http://localhost:5173
└── Preload: tsc → dist/electron/
```

### Production Build
```
Source → Compilation → Bundling → Packaging
├── Main: tsc → dist/electron/
├── Renderer: Vite → dist/renderer/
└── Package: electron-builder → release/
```

## Deployment Architecture

### Distribution Strategy
- **Windows**: NSIS installer (.exe)
- **macOS**: DMG package (.dmg)
- **Linux**: AppImage (.appimage)

### Auto-updater (Future)
- **Update Server**: GitHub Releases
- **Update Check**: On application start
- **Background Download**: Silent updates
- **User Notification**: Update available prompt

## Performance Considerations

### Optimization Strategies
- **Code Splitting**: Lazy loading components
- **Bundle Analysis**: Monitor bundle size
- **Database Indexing**: Optimize queries
- **Memory Management**: Proper cleanup

### Monitoring
- **Performance Metrics**: Bundle size, load time
- **Error Tracking**: Application errors
- **Usage Analytics**: Feature usage (future)

## Scalability Considerations

### Horizontal Scaling
- **Multi-window Support**: Independent windows
- **Plugin Architecture**: Extensible features
- **Module Federation**: Micro-frontend approach

### Vertical Scaling
- **Database Optimization**: Indexing, query optimization
- **Memory Management**: Efficient data structures
- **Process Management**: Worker threads for heavy tasks

## Security Considerations

### Threat Model
- **Code Injection**: Prevented by context isolation
- **Data Exposure**: Secure IPC communication
- **File Access**: Controlled through main process
- **Network Security**: HTTPS for external APIs

### Security Measures
- **Input Sanitization**: All user inputs
- **SQL Injection Prevention**: Prepared statements
- **XSS Prevention**: React's built-in protection
- **CSRF Protection**: Not applicable (desktop app)

## Future Architecture Enhancements

### Planned Improvements
1. **Plugin System**: Extensible architecture
2. **Multi-database Support**: PostgreSQL, MySQL
3. **Real-time Updates**: WebSocket integration
4. **Offline Support**: Service worker implementation
5. **Cloud Sync**: Data synchronization
6. **Advanced Security**: Encryption at rest

### Migration Strategy
- **Backward Compatibility**: Maintain API contracts
- **Gradual Migration**: Incremental updates
- **Feature Flags**: Toggle new features
- **Rollback Plan**: Version rollback capability