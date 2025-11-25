// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Mail, UserCircle } from 'fe/icons/lucide-react'
import { Avatar } from 'fe/ui/basic/avatar'
import { Card, CardContent, CardHeader } from 'fe/ui/basic/card'
import { User } from './query'

interface Props {
  user: User
}

export function UserCard({ user }: Props) {
  const initials = user.name
    .split(' ')
    .map((name) => name[0])
    .join('')
    .toUpperCase()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-center">
          <Avatar
            className="size-16 border-2 border-white"
            name={user.name}
            src={user.avatar}
            alt={user.name}
            initials={initials}
          />
        </div>
      </CardHeader>
      <CardContent>
        <h3 className="text-center text-lg font-semibold">{user.name}</h3>
        <div className="mt-2 flex items-center justify-center text-sm text-gray-500">
          <Mail className="mr-1 size-4" />
          <span>{user.email}</span>
        </div>
        <div className="mt-1 flex items-center justify-center text-sm text-gray-500">
          <UserCircle className="mr-1 size-4" />
          <span>{user.role}</span>
        </div>
      </CardContent>
    </Card>
  )
}
