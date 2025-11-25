// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getUsersList } from 'app/shared/query-func'
import { usersList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { navigate } from 'fe/core/routing'
import { UserPlus } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { UserCard } from './utils/user-card'

export default function UsersPage() {
  const queryResult = useQuery({ queryKey: usersList(), queryFn: getUsersList })

  return (
    <div className="py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Users</h1>
        <Button onClick={() => navigate(routes.newUser)}>
          <UserPlus className="mr-2 size-4" />
          Add User
        </Button>
      </div>

      <RenderQueryPage
        result={queryResult}
        render={(users) => (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {users.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      />
    </div>
  )
}
