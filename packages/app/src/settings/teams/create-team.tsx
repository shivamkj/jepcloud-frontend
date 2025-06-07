// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/core/route-paths'
import { Form, InferType, registerFunc, s, SubmitButton, useForm } from 'core/form'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Users } from 'icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { SubmitHandler } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { Textarea } from 'ui/inputs/text-area'
import { allTeamsKey, createTeam } from './utils/query'

export const teamDetails = s.object({
  name: s.string(),
  description: s.string(),
})

type TeamData = InferType<typeof teamDetails>

export default function TeamForm() {
  const formHook = useForm<TeamData>()
  const register = registerFunc(formHook.register, teamDetails)

  const createTeamMutation = useMutation({
    mutationFn: createTeam,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: allTeamsKey })
      toast.success('Team has been created successfully', { id: 'tc428' })
      navigate(routes.teamsList)
    },
  })

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Users className="mr-2 size-5" />
          Create New Team
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form
          handleSubmit={createTeamMutation.mutate as SubmitHandler<TeamData>}
          schema={teamDetails}
          hooks={formHook}
          className="space-y-4">
          <Input id="name" label="Team Name" placeholder="Engineering Team" {...register('name')} />

          <Textarea
            id="description"
            label="Description"
            placeholder="A brief description of the team"
            {...register('description')}
            rows={4}
          />

          <SubmitButton>Create Team</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
