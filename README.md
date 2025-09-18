# Electron Emerald

A modern React + Electron application with TypeORM, better-sqlite3, and shadcn/ui.

## Features

- ✅ React 18 with TypeScript
- ✅ Electron with Express API server
- ✅ TypeORM with better-sqlite3 database
- ✅ CRUD operations for user management
- ✅ Internationalization (i18n) with English and Spanish
- ✅ shadcn/ui components with Tailwind CSS
- ✅ SOLID principles architecture
- ✅ Vite for fast development
- ✅ Vitest for testing
- ✅ Electron Builder for packaging

## Project Structure

```
src/
├── main/           # Electron main process
├── preload/        # Electron preload scripts
├── renderer/       # React frontend
└── shared/         # Shared types and entities
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build application
npm run build

# Package for distribution
npm run dist
```

## Architecture

The application follows SOLID principles and uses Express APIs for communication:

- **Single Responsibility**: Each service has one responsibility
- **Open/Closed**: Services are open for extension, closed for modification
- **Liskov Substitution**: Interfaces can be substituted with implementations
- **Interface Segregation**: Small, focused interfaces
- **Dependency Inversion**: High-level modules don't depend on low-level modules
- **API Communication**: Frontend uses axios to communicate with Express server instead of IPC

## Technologies

- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui, axios
- **Backend**: Electron, Express, TypeORM, better-sqlite3
- **Build**: Vite, electron-builder
- **Testing**: Vitest
- **i18n**: react-i18next