// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/core/route-paths'
import { Form, InferType, s, SubmitButton, useForm } from 'core/form'
import { queryClient, useMutation } from 'core/react-query'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { UserPlus } from 'icons/lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { registerFunc, SubmitHandler } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { Select } from 'ui/inputs/select'
import { createUser } from './utils/query'

export const userDetails = s.object({
  name: s.string(),
  email: s.string(),
  role: s.string(),
})

type UserData = InferType<typeof userDetails>

export default function UserForm() {
  const formHook = useForm<UserData>()
  const register = registerFunc(formHook.register, userDetails)

  const createUserMutation = useMutation({
    mutationFn: createUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success('User has been created successfully')
      navigate(routes.usersList)
    },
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
        <Form
          handleSubmit={createUserMutation.mutate as SubmitHandler<UserData>}
          hooks={formHook}
          schema={userDetails}
          className="space-y-4">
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
                message: 'Invalid email address',
              },
            })}
          />

          <Select<UserData>
            name="role"
            label="Role"
            options={[
              { label: 'Admin', value: 'admin' },
              { label: 'Member', value: 'member' },
              { label: 'Guest', value: 'guest' },
            ]}
          />

          <SubmitButton>Create User</SubmitButton>
        </Form>
      </CardContent>
    </Card>
  )
}
