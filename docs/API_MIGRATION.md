# API Migration: From IPC to Express

## Overview

The application has been migrated from Electron IPC communication to Express API server for better separation of concerns and easier testing.

## Changes Made

### 1. Express Server Setup
- Added Express server in `src/main/server/express-server.ts`
- Server runs on port 3001 by default
- Provides RESTful API endpoints for user operations

### 2. API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| POST | `/api/users` | Create a new user |
| PUT | `/api/users/:id` | Update user by ID |
| DELETE | `/api/users/:id` | Delete user by ID |

### 3. Frontend Changes
- Created `src/renderer/src/services/api.ts` using axios
- Updated `App.tsx` to use API service instead of IPC
- Removed database-related IPC handlers

### 4. Removed Files
- `src/main/ipc/handlers/database.handler.ts`
- `src/main/ipc/handlers/database.handler.test.ts`

### 5. Updated Files
- `src/main/main.ts` - Added Express server initialization
- `src/main/ipc/ipc-manager.ts` - Removed database handler
- `src/preload/preload.ts` - Removed database IPC methods
- `src/shared/constants/ipc-channels.ts` - Removed database channels

## Benefits

1. **Better Separation**: Clear separation between frontend and backend
2. **Easier Testing**: API endpoints can be tested independently
3. **Standard HTTP**: Uses standard HTTP methods and status codes
4. **Scalability**: Easier to extend with additional API endpoints
5. **Development**: Can use standard HTTP tools for debugging

## Window Controls

Window controls (minimize, maximize, close) still use IPC as they require direct Electron API access.