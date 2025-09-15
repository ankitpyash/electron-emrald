# API Documentation

## IPC API Reference

### Database Operations

#### Get All Users

```typescript
window.electronAPI.user.getAll(): Promise<User[]>
```

#### Create User

```typescript
window.electronAPI.user.create(userData: CreateUserDto): Promise<User>
```

#### Update User

```typescript
window.electronAPI.user.update(id: number, userData: UpdateUserDto): Promise<User>
```

#### Delete User

```typescript
window.electronAPI.user.delete(id: number): Promise<void>
```

### Window Controls

#### Minimize Window

```typescript
window.electronAPI.window.minimize(): Promise<void>
```

#### Maximize/Restore Window

```typescript
window.electronAPI.window.maximize(): Promise<void>
```

#### Close Window

```typescript
window.electronAPI.window.close(): Promise<void>
```

## Type Definitions

### User Entity

```typescript
interface User {
  id: number
  name: string
  email: string
  age?: number
}
```

### DTOs

```typescript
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
```

## IPC Channels

### Constants

```typescript
export const IPC_CHANNELS = {
  DATABASE: {
    GET_USERS: 'database:get-users',
    CREATE_USER: 'database:create-user',
    UPDATE_USER: 'database:update-user',
    DELETE_USER: 'database:delete-user',
  },
  WINDOW: {
    MINIMIZE: 'window:minimize',
    MAXIMIZE: 'window:maximize',
    CLOSE: 'window:close',
  },
} as const
```
