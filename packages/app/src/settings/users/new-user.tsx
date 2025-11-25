// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { InferType, s, useForm } from 'fe/core/form'
import { Form, SubmitButton } from 'fe/core/form/components'
import { queryClient, useMutation } from 'fe/core/react-query'
import { navigate } from 'fe/core/routing'
import { toast } from 'fe/core/toast-manager'
import { UserPlus } from 'fe/icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'fe/ui/basic/card'
import { SubmitHandler } from 'fe/ui/form'
import { Input } from 'fe/ui/inputs/input'
import { Select } from 'fe/ui/inputs/select'
import { createUser } from './utils/query'

const userDetails = s.object({
  name: s.string(),
  email: s.string(),
  role: s.string()
})

type UserData = InferType<typeof userDetails>

export default function UserForm() {
  const formCtx = useForm<UserData>(userDetails)
  const { register } = formCtx.hooks

  const createUserMutation = useMutation({
    mutationFn: createUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success('User has been created successfully')
      navigate(routes.usersList)
    }
  })

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <UserPlus className="mr-2 size-5" />
          Add New User
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form handleSubmit={createUserMutation.mutate as SubmitHandler<UserData>} ctx={formCtx} className="space-y-4">
          <Input label="Name" placeholder="John Doe" {...register('name', { required: 'Name is required' })} />

          <Input
            id="email"
            type="email"
            label="Email"
            placeholder="john@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            })}
          />

          <Select<UserData>
            name="role"
            label="Role"
            options={[
              { label: 'Admin', value: 'admin' },
              { label: 'Member', value: 'member' },
              { label: 'Guest', value: 'guest' }
            ]}
          />

          <SubmitButton>Create User</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
