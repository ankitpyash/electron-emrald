# Code Review Checklist

## General Code Quality

### ✅ Code Structure

- [ ] Files follow naming conventions (PascalCase for components, camelCase for functions)
- [ ] Imports are organized (Node modules → Internal → Relative)
- [ ] Functions/methods have single responsibility
- [ ] Code is properly formatted (Prettier)
- [ ] No unused imports or variables
- [ ] Consistent indentation and spacing

### ✅ TypeScript

- [ ] All functions have proper return types
- [ ] Interfaces are used instead of `any`
- [ ] Optional properties use `?` correctly
- [ ] Generic constraints are applied where needed
- [ ] Const assertions used for constants (`as const`)

## Architecture & Design

### ✅ SOLID Principles

- [ ] Single Responsibility: Each class/function has one purpose
- [ ] Open/Closed: Code is extensible without modification
- [ ] Dependency Inversion: Dependencies are injected, not hardcoded
- [ ] Interface Segregation: Interfaces are focused and minimal

### ✅ Project Structure

- [ ] Files are in correct directories (`main/`, `renderer/`, `shared/`)
- [ ] Shared code is in `shared/` folder
- [ ] Business logic is separated from UI components
- [ ] Services follow repository pattern

## Electron-Specific

### ✅ Security

- [ ] `nodeIntegration: false` in BrowserWindow
- [ ] `contextIsolation: true` enabled
- [ ] Preload script uses `contextBridge.exposeInMainWorld`
- [ ] No direct Node.js access in renderer
- [ ] Input validation on all IPC handlers

### ✅ IPC Communication

- [ ] IPC channels use constants from `IPC_CHANNELS`
- [ ] Handlers are separated by domain (database, window, etc.)
- [ ] Error handling in all IPC handlers
- [ ] No sensitive data exposed through IPC

## React Components

### ✅ Component Structure

- [ ] Props interface defined first
- [ ] Hooks declared before event handlers
- [ ] Event handlers before useEffect
- [ ] Single return statement
- [ ] Proper component naming (PascalCase)

### ✅ Hooks Usage

- [ ] `useCallback` for event handlers passed as props
- [ ] `useMemo` for expensive calculations
- [ ] Dependency arrays are complete and minimal
- [ ] Custom hooks for reusable logic

### ✅ State Management

- [ ] State is kept minimal and local when possible
- [ ] State updates are immutable
- [ ] Loading and error states handled
- [ ] Form validation implemented

## Database & Services

### ✅ TypeORM Entities

- [ ] Proper decorators (`@Entity`, `@Column`, etc.)
- [ ] Primary keys defined
- [ ] Nullable fields marked correctly
- [ ] Relationships properly configured

### ✅ Service Layer

- [ ] Services implement interfaces
- [ ] Proper error handling with try/catch
- [ ] Database transactions where needed
- [ ] Input validation before database operations

## UI/UX

### ✅ shadcn/ui Components

- [ ] Components use proper variants and sizes
- [ ] Accessibility attributes included
- [ ] Consistent spacing with Tailwind classes
- [ ] Icons from lucide-react used consistently

### ✅ Styling

- [ ] Tailwind utility classes used correctly
- [ ] No inline styles
- [ ] Responsive design considered
- [ ] Dark mode support if applicable

## Internationalization

### ✅ i18n Implementation

- [ ] All user-facing text uses `t()` function
- [ ] Translation keys follow hierarchical structure
- [ ] No hardcoded strings in components
- [ ] Language switching works correctly

## Testing

### ✅ Test Coverage

- [ ] Unit tests for services and utilities
- [ ] Component tests for UI logic
- [ ] Mocks for external dependencies
- [ ] Test descriptions are clear and specific

### ✅ Test Quality

- [ ] Tests are isolated and independent
- [ ] Setup and teardown properly handled
- [ ] Edge cases covered
- [ ] Error scenarios tested

## Performance

### ✅ React Performance

- [ ] Unnecessary re-renders avoided
- [ ] Large lists use virtualization if needed
- [ ] Images optimized and lazy-loaded
- [ ] Bundle size is reasonable

### ✅ Database Performance

- [ ] Queries select only needed fields
- [ ] Proper indexing on frequently queried fields
- [ ] N+1 query problems avoided
- [ ] Connection pooling configured

## Error Handling

### ✅ Error Management

- [ ] All async operations wrapped in try/catch
- [ ] User-friendly error messages
- [ ] Errors logged with context
- [ ] Graceful degradation for failures

### ✅ Validation

- [ ] Input validation on client and server
- [ ] Type checking for all parameters
- [ ] Boundary conditions handled
- [ ] SQL injection prevention

## Security

### ✅ Data Protection

- [ ] No sensitive data in logs
- [ ] Input sanitization implemented
- [ ] SQL injection prevention
- [ ] XSS protection in place

### ✅ Electron Security

- [ ] Content Security Policy configured
- [ ] File system access restricted
- [ ] External URLs properly validated
- [ ] Auto-updater security considered

## Documentation

### ✅ Code Documentation

- [ ] Complex logic has comments
- [ ] Public APIs documented
- [ ] README updated if needed
- [ ] Breaking changes noted

### ✅ Commit Quality

- [ ] Commit message follows convention
- [ ] Changes are atomic and focused
- [ ] No debugging code committed
- [ ] Version numbers updated if needed

## Build & Deployment

### ✅ Build Process

- [ ] All builds pass without warnings
- [ ] Assets are properly bundled
- [ ] Environment variables configured
- [ ] Production optimizations applied

### ✅ Dependencies

- [ ] No unnecessary dependencies added
- [ ] Security vulnerabilities checked
- [ ] Version compatibility verified
- [ ] License compatibility confirmed

## Final Checks

### ✅ Functionality

- [ ] Feature works as expected
- [ ] No regression in existing features
- [ ] Cross-platform compatibility tested
- [ ] Performance impact assessed

### ✅ Code Quality Tools

- [ ] ESLint passes without errors
- [ ] Prettier formatting applied
- [ ] TypeScript compilation successful
- [ ] Tests pass in CI/CD pipeline

---

## Review Completion

**Reviewer:** **\*\***\_\_\_\_**\*\***  
**Date:** **\*\***\_\_\_\_**\*\***  
**Overall Assessment:** ⭐⭐⭐⭐⭐

**Summary:**

- [ ] Code meets all quality standards
- [ ] Security requirements satisfied
- [ ] Performance considerations addressed
- [ ] Documentation is adequate

**Action Required:**

- [ ] Approved - Ready to merge
- [ ] Approved with minor changes
- [ ] Requires significant changes
- [ ] Needs architectural review
