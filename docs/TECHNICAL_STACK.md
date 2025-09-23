# Technical Stack - Electron Emerald

## Overview
This document provides a comprehensive overview of the technical stack used in the Electron Emerald desktop application.

## Technology Stack Table

| Category | Technology | Version | Purpose | Documentation |
|----------|------------|---------|---------|---------------|
| **Runtime Environment** |
| Node.js | 18+ | JavaScript runtime for main process | [nodejs.org](https://nodejs.org/) |
| Electron | ^37.0.0 | Cross-platform desktop app framework | [electronjs.org](https://www.electronjs.org/) |
| Chromium | Built-in | Web engine for renderer process | [chromium.org](https://www.chromium.org/) |
| **Frontend Framework** |
| React | ^19.0.0 | UI library for building user interfaces | [react.dev](https://react.dev/) |
| React DOM | ^19.0.0 | React renderer for web | [react.dev](https://react.dev/) |
| React Router | Latest | Client-side routing | [reactrouter.com](https://reactrouter.com/) |
| **Language & Type Safety** |
| TypeScript | ^5.7.2 | Static type checking | [typescriptlang.org](https://www.typescriptlang.org/) |
| **Build Tools** |
| Vite | ^7.0.0 | Fast build tool and dev server | [vitejs.dev](https://vitejs.dev/) |
| electron-builder | ^25.1.8 | Package and build Electron apps | [electron.build](https://www.electron.build/) |
| **Database & ORM** |
| SQLite3 | Latest | Embedded database | [sqlite.org](https://www.sqlite.org/) |
| better-sqlite3 | ^12.2.0 | Fast SQLite3 bindings for Node.js | [github.com/WiseLibs/better-sqlite3](https://github.com/WiseLibs/better-sqlite3) |
| TypeORM | ^0.3.20 | Object-Relational Mapping | [typeorm.io](https://typeorm.io/) |
| **Backend Framework** |
| Express.js | Latest | Web application framework | [expressjs.com](https://expressjs.com/) |
| **UI Components & Styling** |
| shadcn/ui | Latest | Re-usable component library | [ui.shadcn.com](https://ui.shadcn.com/) |
| Radix UI | Latest | Low-level UI primitives | [radix-ui.com](https://www.radix-ui.com/) |
| Tailwind CSS | ^3.4.14 | Utility-first CSS framework | [tailwindcss.com](https://tailwindcss.com/) |
| PostCSS | ^8.4.49 | CSS post-processor | [postcss.org](https://postcss.org/) |
| Autoprefixer | ^10.4.20 | CSS vendor prefixing | [autoprefixer.github.io](https://autoprefixer.github.io/) |
| tailwindcss-animate | ^1.0.7 | Animation utilities for Tailwind | [github.com/jamiebuilds/tailwindcss-animate](https://github.com/jamiebuilds/tailwindcss-animate) |
| **Internationalization** |
| i18next | ^25.4.1 | Internationalization framework | [i18next.com](https://www.i18next.com/) |
| react-i18next | ^15.1.2 | React bindings for i18next | [react.i18next.com](https://react.i18next.com/) |
| **State Management** |
| React Hooks | Built-in | State management (useState, useEffect) | [react.dev/reference/react](https://react.dev/reference/react) |
| Context API | Built-in | Global state management | [react.dev/reference/react/createContext](https://react.dev/reference/react/createContext) |
| **HTTP Client** |
| Axios | Latest | Promise-based HTTP client | [axios-http.com](https://axios-http.com/) |
| Fetch API | Built-in | Native HTTP client | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) |
| **Testing Framework** |
| Vitest | ^3.2.4 | Fast unit test framework | [vitest.dev](https://vitest.dev/) |
| Testing Library | ^16.1.0 | Simple testing utilities | [testing-library.com](https://testing-library.com/) |
| Jest DOM | ^6.6.3 | Custom Jest matchers for DOM | [github.com/testing-library/jest-dom](https://github.com/testing-library/jest-dom) |
| User Event | ^14.5.2 | User interaction simulation | [testing-library.com/docs/user-event/intro](https://testing-library.com/docs/user-event/intro) |
| **Code Quality & Linting** |
| ESLint | ^9.15.0 | JavaScript/TypeScript linter | [eslint.org](https://eslint.org/) |
| Prettier | ^3.3.3 | Code formatter | [prettier.io](https://prettier.io/) |
| Husky | ^9.1.7 | Git hooks | [typicode.github.io/husky](https://typicode.github.io/husky/) |
| lint-staged | ^15.2.10 | Run linters on staged files | [github.com/okonet/lint-staged](https://github.com/okonet/lint-staged) |
| **Utility Libraries** |
| clsx | ^2.1.1 | Conditional className utility | [github.com/lukeed/clsx](https://github.com/lukeed/clsx) |
| tailwind-merge | ^2.5.4 | Merge Tailwind CSS classes | [github.com/dcastil/tailwind-merge](https://github.com/dcastil/tailwind-merge) |
| class-variance-authority | ^0.7.1 | Component variant utility | [cva.style](https://cva.style/) |
| lucide-react | ^0.460.0 | Icon library | [lucide.dev](https://lucide.dev/) |
| **Development Tools** |
| concurrently | ^9.1.0 | Run multiple commands concurrently | [github.com/open-cli-tools/concurrently](https://github.com/open-cli-tools/concurrently) |
| wait-on | ^8.0.1 | Wait for resources to become available | [github.com/jeffbski/wait-on](https://github.com/jeffbski/wait-on) |
| cross-env | ^7.0.3 | Cross-platform environment variables | [github.com/kentcdodds/cross-env](https://github.com/kentcdodds/cross-env) |
| **Reflection & Metadata** |
| reflect-metadata | ^0.2.2 | Metadata reflection API | [github.com/rbuckton/reflect-metadata](https://github.com/rbuckton/reflect-metadata) |
| **Electron Specific** |
| @electron/rebuild | ^4.0.1 | Rebuild native modules for Electron | [github.com/electron/rebuild](https://github.com/electron/rebuild) |

## Architecture Layers

| Layer | Technologies | Purpose |
|-------|-------------|---------|
| **Presentation Layer** | React, shadcn/ui, Tailwind CSS, Lucide Icons | User interface and user experience |
| **Communication Layer** | IPC, Express.js, Axios | Inter-process communication and HTTP requests |
| **Business Logic Layer** | TypeScript Services, Validation | Application logic and business rules |
| **Data Access Layer** | TypeORM, better-sqlite3 | Database operations and data persistence |
| **Security Layer** | Context Isolation, CSP, Preload Scripts | Application security and sandboxing |

## Development Environment

| Tool | Purpose | Configuration |
|------|---------|---------------|
| VS Code | Primary IDE | Extensions: TypeScript, ESLint, Prettier |
| Git | Version control | Husky hooks for pre-commit checks |
| npm | Package manager | Lock file for dependency management |
| Windows | Target platform | Native Windows integration |

## Build & Deployment

| Stage | Tools | Output |
|-------|-------|--------|
| Development | Vite, Electron | Hot reload, dev tools |
| Testing | Vitest, Testing Library | Test reports, coverage |
| Linting | ESLint, Prettier | Code quality checks |
| Building | electron-builder | Platform-specific installers |
| Packaging | NSIS, MSI | Windows installers |

## Performance Considerations

| Aspect | Technology | Benefit |
|--------|------------|---------|
| Build Speed | Vite | Fast HMR and build times |
| Database | better-sqlite3 | High-performance SQLite bindings |
| UI Rendering | React 19 | Concurrent features and optimizations |
| Bundle Size | Tree shaking | Smaller application bundles |
| Memory Usage | Context isolation | Secure and efficient memory management |

## Security Features

| Feature | Implementation | Purpose |
|---------|----------------|---------|
| Context Isolation | Electron preload | Secure IPC communication |
| Node Integration | Disabled in renderer | Prevent direct Node.js access |
| Content Security Policy | HTTP headers | Prevent XSS attacks |
| Input Validation | TypeScript + Validation | Prevent injection attacks |
| Secure Defaults | Electron security best practices | Overall application security |

## Supported Platforms

| Platform | Architecture | Installer Format |
|----------|-------------|------------------|
| Windows 10/11 | x64, arm64 | MSI, NSIS |
| Windows Server | x64 | MSI |

## Minimum Requirements

| Component | Requirement |
|-----------|-------------|
| OS | Windows 10 (1903) or later |
| RAM | 4 GB minimum, 8 GB recommended |
| Storage | 500 MB available space |
| Display | 1024x768 minimum resolution |
| Network | Internet connection for updates |

## License Information

| Component | License | Commercial Use |
|-----------|---------|----------------|
| Electron | MIT | ✅ Yes |
| React | MIT | ✅ Yes |
| TypeScript | Apache 2.0 | ✅ Yes |
| shadcn/ui | MIT | ✅ Yes |
| Tailwind CSS | MIT | ✅ Yes |
| SQLite | Public Domain | ✅ Yes |
| TypeORM | MIT | ✅ Yes |

---

*Last updated: January 2024*
*For technical support, please refer to the project documentation or contact the development team.*