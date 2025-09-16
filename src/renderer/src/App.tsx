import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from './components/ui/button'
import { UserList } from './components/UserList'
import { UserForm } from './components/UserForm'
import { LanguageSelector } from './components/LanguageSelector'
import { Plus } from 'lucide-react'
import { User } from '../../shared/entities/User'
import { CreateUserDto, UpdateUserDto } from '../../shared/types'

declare global {
  interface Window {
    electronAPI: {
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
  }
}

function App() {
  const { t } = useTranslation()
  const [users, setUsers] = useState<User[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | undefined>()

  useEffect(() => {
    loadUsers()
  }, [])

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
    }
  }

  const handleCreateUser = async (userData: CreateUserDto) => {
    try {
      if (!window.electronAPI) {
        return
      }
      await window.electronAPI.user.create(userData)
      loadUsers()
    } catch (error) {
      console.error('Failed to create user:', error)
    }
  }

  const handleUpdateUser = async (userData: UpdateUserDto) => {
    if (!editingUser || !window.electronAPI) {
      return
    }
    try {
      await window.electronAPI.user.update(editingUser.id, userData)
      loadUsers()
      setEditingUser(undefined)
    } catch (error) {
      console.error('Failed to update user:', error)
    }
  }

  const handleDeleteUser = async (id: number) => {
    if (confirm(t('confirmDelete'))) {
      try {
        if (!window.electronAPI) {
          return
        }
        await window.electronAPI.user.delete(id)
        loadUsers()
      } catch (error) {
        console.error('Failed to delete user:', error)
      }
    }
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setIsFormOpen(true)
  }

  const handleFormSubmit = (userData: CreateUserDto | UpdateUserDto) => {
    if (editingUser) {
      handleUpdateUser(userData as UpdateUserDto)
    } else {
      handleCreateUser(userData as CreateUserDto)
    }
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setEditingUser(undefined)
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <LanguageSelector />
      </div>

      <div className="flex justify-between items-center mb-6">
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          {t('addUser')}
        </Button>
      </div>

      <UserList
        users={users}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
      />

      {isFormOpen && (
        <UserForm
          onSubmit={handleFormSubmit}
          onCancel={handleFormClose}
          initialData={editingUser}
        />
      )}
    </div>
  )
}

export default App
