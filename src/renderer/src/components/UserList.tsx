import React from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from './ui/button'
import { Edit, Trash2 } from 'lucide-react'
import { User } from '../../../shared/entities/User'

interface UserListProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (id: number) => void
}

export const UserList: React.FC<UserListProps> = ({
  users,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">{t('users')}</h2>
      <div className="border rounded-lg">
        <table className="w-full">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="p-4 text-left">{t('name')}</th>
              <th className="p-4 text-left">{t('email')}</th>
              <th className="p-4 text-left">{t('age')}</th>
              <th className="p-4 text-left">{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b">
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.age || '-'}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onEdit(user)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onDelete(user.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
