# Developer Onboarding Guide - Electron Emerald


This guide will help you get up and running with the Electron Emerald project quickly and efficiently.

## Prerequisites

### Required Software

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Git** - [Download](https://git-scm.com/)
- **VS Code** (recommended) - [Download](https://code.visualstudio.com/)

### VS Code Extensions (Essential)

```
- ES7+ React/Redux/React-Native snippets
- TypeScript Importer
- Prettier - Code formatter
- ESLint
- Tailwind CSS IntelliSense
- Auto Rename Tag
- GitLens
- Thunder Client (API testing)
- Error Lens (inline error display)
- Bracket Pair Colorizer 2
- Path Intellisense
- Auto Import - ES6, TS, JSX, TSX
- TypeScript Hero
- React snippets
- Electron snippets
```

## Project Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd electron-emerald
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development

```bash
npm run dev
```

### 4. Build & Deployment

```bash
# Development build
npm run build

# Production package
npm run dist

# Test production build
npm run preview
```

## Project Architecture

### Technology Stack

- **Frontend**: React 19 + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: Electron + TypeORM + better-sqlite3
- **Build**: Vite + electron-builder
- **Testing**: Vitest
- **Code Quality**: ESLint + Prettier + Husky

### Project Structure

```
src/
├── main/           # Electron main process
│   ├── ipc/        # IPC handlers
│   ├── services/   # Business logic
│   └── main.ts     # Entry point
├── preload/        # Secure IPC bridge
├── renderer/       # React frontend
│   └── src/
│       ├── components/
│       ├── i18n/
│       └── lib/
└── shared/         # Shared code
    ├── constants/
    ├── entities/
    └── types/
```

## Development Workflow

### 1. Feature Development

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes
# Commit with conventional format
git commit -m "feat: add user management feature"

# Push and create PR
git push origin feature/your-feature-name
```

### 2. Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format

# Run tests
npm test

# Build project
npm run build
```

### 3. Commit Convention

```
feat: new feature
fix: bug fix
docs: documentation
style: formatting
refactor: code restructuring
test: adding tests
chore: maintenance
```

## Key Concepts

### IPC Communication

```typescript
// Use constants for channels
import { IPC_CHANNELS } from '../shared/constants/ipc-channels'

// Main process handler
ipcMain.handle(IPC_CHANNELS.DATABASE.GET_USERS, () => userService.getAll())

// Renderer process call
window.electronAPI.user.getAll()
```

### Component Structure

```typescript
interface Props {
  // Props first
}

export const Component: React.FC<Props> = ({ prop }) => {
  // 1. Hooks
  const [state, setState] = useState()
  const { t } = useTranslation()

  // 2. Event handlers
  const handleClick = useCallback(() => {}, [])

  // 3. Effects
  useEffect(() => {}, [])

  // 4. Render
  return <div>{/* JSX */}</div>
}
```

## Common Tasks

### Adding New Feature

1. Create entity in `src/shared/entities/`
2. Add types in `src/shared/types/`
3. Create service in `src/main/services/`
4. Add IPC handler in `src/main/ipc/handlers/`
5. Create React components in `src/renderer/src/components/`
6. Add translations in `src/renderer/src/i18n/locales/`

### Database Changes

```typescript
// 1. Update entity
@Entity()
export class User {
  @Column()
  newField!: string
}

// 2. Update service
async updateUser(id: number, data: UpdateUserDto) {
  // Implementation
}

// 3. Add IPC handler
ipcMain.handle('user:update', (_, id, data) =>
  userService.update(id, data)
)
```

### UI Components

```typescript
// Use shadcn/ui components
import { Button } from './ui/button'
import { Input } from './ui/input'

// Follow Tailwind patterns
<Button className="flex items-center gap-2" variant="outline">
  <Icon className="h-4 w-4" />
  {t('button.text')}
</Button>
```

## Testing Guidelines

### Component Tests

```typescript
import { render, screen } from '@testing-library/react'

describe('Component', () => {
  it('renders correctly', () => {
    render(<Component />)
    expect(screen.getByText('Expected Text')).toBeInTheDocument()
  })
})
```

### Service Tests

```typescript
describe('UserService', () => {
  let service: UserService

  beforeEach(() => {
    service = new UserService(mockRepository)
  })

  it('creates user', async () => {
    const result = await service.create(userData)
    expect(result).toBeDefined()
  })
})
```

## Security Best Practices

### Electron Security

- ✅ `nodeIntegration: false`
- ✅ `contextIsolation: true`
- ✅ Use preload scripts
- ✅ Validate all IPC inputs

### Code Security

- ✅ Input validation
- ✅ SQL injection prevention
- ✅ XSS protection
- ✅ No sensitive data in logs

## Debugging

### Development Tools

```bash
# Electron with DevTools
npm run dev

# React DevTools available in renderer
# Electron DevTools for main process debugging
```

### Common Issues

1. **IPC not working**: Check preload script exposure
2. **Database errors**: Verify entity decorators
3. **Build failures**: Check TypeScript errors
4. **Styling issues**: Verify Tailwind classes

## Resources

### Documentation

- [README.md](../README.md) - Project overview
- [Best Practices](./BEST_PRACTICES.md) - Coding standards
- [Code Review Checklist](./CODE_REVIEW_CHECKLIST.md) - Review guide
- [Architecture Overview](./ARCHITECTURE.md) - System architecture
- [API Documentation](./API.md) - IPC API reference

### External Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeORM Documentation](https://typeorm.io/)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)





## Advanced Topics

### Performance Optimization

- React.memo for expensive components
- useMemo for calculations
- useCallback for event handlers
- Database query optimization

### Internationalization

```typescript
// Add translations
const { t } = useTranslation()
return <span>{t('user.welcome')}</span>

// Update locale files
// src/renderer/src/i18n/locales/en.json
// src/renderer/src/i18n/locales/es.json
```


