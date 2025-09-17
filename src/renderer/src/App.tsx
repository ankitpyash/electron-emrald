import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from './components/ui/button'
import { UserList } from './components/UserList'
import { UserForm } from './components/UserForm'
import { LanguageSelector } from './components/LanguageSelector'
import { Plus } from 'lucide-react'
import { User } from '../../shared/entities/User'
import { CreateUserDto, UpdateUserDto } from '../../shared/types'
import { userAPI } from './services/api'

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
      const users = await userAPI.getAll()
      setUsers(users)
    } catch (error) {
      console.error('Failed to load users:', error)
    }
  }

  const handleCreateUser = async (userData: CreateUserDto) => {
    try {
      await userAPI.create(userData)
      loadUsers()
    } catch (error) {
      console.error('Failed to create user:', error)
    }
  }

  const handleUpdateUser = async (userData: UpdateUserDto) => {
    if (!editingUser) {
      return
    }
    try {
      await userAPI.update(editingUser.id, userData)
      loadUsers()
      setEditingUser(undefined)
    } catch (error) {
      console.error('Failed to update user:', error)
    }
  }

  const handleDeleteUser = async (id: number) => {
    //NOTE: This need to be removed with react confirm box
    if (confirm(t('confirmDelete'))) {
      try {
        await userAPI.delete(id)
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
