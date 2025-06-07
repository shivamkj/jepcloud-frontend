// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/core/route-paths'
import { AsyncSelect, selectValue } from 'core/components/async-select'
import { Form, InferType, s, SubmitButton } from 'core/form'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { UserPlus } from 'icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { SubmitHandler, useForm } from 'ui/form'
import { getUsers } from '../users/utils/query'
import { addUserToTeam, allTeamsKey, getTeams } from './utils/query'

export const addUserForm = s.object({
  team: selectValue,
  user: selectValue,
})

type AddUserForm = InferType<typeof addUserForm>

async function getTeamsOptions() {
  const teams = await getTeams()
  return teams.map((t) => ({ label: t.name, value: t.id }))
}

async function getUsersOptions() {
  const users = await getUsers()
  return users.map((t) => ({ label: t.name, value: t.id }))
}

export default function AddUserToTeam() {
  const formHook = useForm<AddUserForm>()

  const mutation = useMutation({
    mutationFn: (data: AddUserForm) => addUserToTeam(data.team.value, data.user.value),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: allTeamsKey })
      toast.success('User has been added to the team')
      navigate(routes.teamsList)
    },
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
        <Form
          handleSubmit={mutation.mutate as SubmitHandler<AddUserForm>}
          schema={addUserForm}
          hooks={formHook}
          className="space-y-4">
          <AsyncSelect<AddUserForm>
            label="Select Team"
            name="team"
            queryFn={getTeamsOptions}
            queryKey={['teamsSelect']}
          />

          <AsyncSelect<AddUserForm>
            label="Select User"
            name="user"
            showSearch
            queryFn={getUsersOptions}
            queryKey={['usersSelect']}
          />

          <SubmitButton>Add User to Team</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
