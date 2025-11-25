// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UserPlus, Users } from 'fe/icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'fe/ui/basic/card'
import { TeamListing } from './query'

interface Props {
  team: TeamListing
}

export function TeamCard({ team }: Props) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-gray-100 pb-3">
        <CardTitle className="flex items-center text-gray-800">
          <div className="bg-primary-100 text-primary-600 mr-3 flex size-8 items-center justify-center rounded-full">
            <Users className="size-4" />
          </div>
          {team.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="my-3 line-clamp-2 text-gray-600">{team.description}</p>
        <div className="mt-4 flex items-center text-sm text-gray-500">
          <UserPlus className="mr-1.5 size-4 text-gray-400" />
          <span className="font-medium text-gray-700">{team.membersCount}</span>
          <span className="ml-1">{team.membersCount === 1 ? 'member' : 'members'}</span>
        </div>
      </CardContent>
    </Card>
  )
}
