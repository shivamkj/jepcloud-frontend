// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getTeamList } from 'app/shared/query-func'
import { teamList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { RenderQueryPage, useQuery } from 'fe/core/react-query'
import { navigate } from 'fe/core/routing'
import { UserPlus, Users } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { TeamCard } from './utils/team-card'

export default function Team() {
  const queryResult = useQuery({ queryKey: teamList(), queryFn: getTeamList })

  return (
    <div className="py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Teams</h1>
        <div className="space-x-2">
          <Button variant="outline" onClick={() => navigate(routes.newTeam)}>
            <Users className="mr-2 size-4" />
            Create Team
          </Button>
          <Button onClick={() => navigate(routes.addUserToTeam)}>
            <UserPlus className="mr-2 size-4" />
            Add User to Team
          </Button>
        </div>
      </div>

      <RenderQueryPage
        result={queryResult}
        render={(teams) => (
          <div className="grid grid-cols-3 gap-4">
            {teams.map((team) => (
              <TeamCard key={team.id} team={team} />
            ))}
          </div>
        )}
      />
    </div>
  )
}
