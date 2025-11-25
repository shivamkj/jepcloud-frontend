// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { teamList } from 'app/shared/query-keys'
import { routes } from 'app/shared/route-paths'
import { InferType, s, useForm } from 'fe/core/form'
import { Form, SubmitButton } from 'fe/core/form/components'
import { queryClient, useMutation } from 'fe/core/react-query'
import { navigate } from 'fe/core/routing'
import { toast } from 'fe/core/toast-manager'
import { Users } from 'fe/icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'fe/ui/basic/card'
import { SubmitHandler } from 'fe/ui/form'
import { Input } from 'fe/ui/inputs/input'
import { Textarea } from 'fe/ui/inputs/text-area'
import { createTeam } from './utils/query'

const teamDetails = s.object({
  name: s.string(),
  description: s.string()
})

type TeamData = InferType<typeof teamDetails>

export default function TeamForm() {
  const formCtx = useForm<TeamData>(teamDetails)
  const { register } = formCtx.hooks

  const createTeamMutation = useMutation({
    mutationFn: createTeam,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: teamList() })
      toast.success('Team has been created successfully', { id: 'tc428' })
      navigate(routes.teamsList)
    }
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
        <Form handleSubmit={createTeamMutation.mutate as SubmitHandler<TeamData>} ctx={formCtx} className="space-y-4">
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
