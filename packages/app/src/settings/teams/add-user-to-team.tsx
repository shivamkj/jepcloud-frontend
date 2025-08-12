// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { queryKeys } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { AsyncSelect } from 'core/components/async-select'
import { Form, InferType, s, SubmitButton } from 'core/form'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { UserPlus } from 'icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { SubmitHandler, useForm } from 'ui/form'
import { getUsers } from '../users/utils/query'
import { addUserToTeam, getTeams, TeamListing, User } from './utils/query'

export const addUserForm = s.object({
  team: s.string(),
  user: s.string()
})

type AddUserForm = InferType<typeof addUserForm>

export default function AddUserToTeam() {
  const formCtx = useForm<AddUserForm>(addUserForm)

  const mutation = useMutation({
    mutationFn: (data: AddUserForm) => addUserToTeam(data.team, data.user),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.teams.list.queryKey })
      toast.success('User has been added to the team')
      navigate(routes.teamsList)
    }
  })

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <UserPlus className="mr-2 size-5" />
          Add User to Team
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form handleSubmit={mutation.mutate as SubmitHandler<AddUserForm>} ctx={formCtx} className="space-y-4">
          <AsyncSelect<AddUserForm, TeamListing[]>
            label="Select Team"
            name="team"
            queryOptions={{ queryKey: ['teamsSelect'], queryFn: getTeams }}
            optionsMapper={(t) => t.map((e) => ({ label: e.name, value: e.id }))}
          />

          <AsyncSelect<AddUserForm, User[]>
            label="Select User"
            name="user"
            showSearch
            queryOptions={{ queryKey: ['usersSelect'], queryFn: getUsers }}
            optionsMapper={(u) => u.map((e) => ({ label: e.name, value: e.id }))}
          />

          <SubmitButton>Add User to Team</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
