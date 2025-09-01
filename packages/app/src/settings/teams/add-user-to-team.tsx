// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { getTeamList, getUsersList } from 'app/shared/query-func'
import { teamList, usersList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { AsyncSelect } from 'core/components/async-select'
import { InferType, s } from 'core/form'
import { Form, SubmitButton } from 'core/form/components'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { UserPlus } from 'icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { SubmitHandler, useForm } from 'ui/form'
import { addUserToTeam, TeamListing, User } from './utils/query'

const addUserForm = s.object({
  team: s.string(),
  user: s.string()
})

type AddUserForm = InferType<typeof addUserForm>

export default function AddUserToTeam() {
  const formCtx = useForm<AddUserForm>(addUserForm)

  const mutation = useMutation({
    mutationFn: (data: AddUserForm) => addUserToTeam(data.team, data.user),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: teamList() })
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
            queryOptions={{ queryKey: teamList(), queryFn: getTeamList }}
            optionsMapper={(t) => t.map((e) => ({ label: e.name, value: e.id }))}
          />

          <AsyncSelect<AddUserForm, User[]>
            label="Select User"
            name="user"
            showSearch
            queryOptions={{ queryKey: usersList(), queryFn: getUsersList }}
            optionsMapper={(u) => u.map((e) => ({ label: e.name, value: e.id }))}
          />

          <SubmitButton>Add User to Team</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
