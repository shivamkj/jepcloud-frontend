// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/core/route-paths'
import { Form, registerFunc, SubmitButton, useForm } from 'core/form'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Save } from 'icons/lucide-react'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { useState } from 'react'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'ui/basic/card'
import { DependentField } from 'ui/inputs/dependent-field'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { SecretInput } from 'ui/inputs/secret-input'
import { Select } from 'ui/inputs/select'
import { Switch } from 'ui/inputs/switch'
import { RegistryDetails, registryDetails, registryTypes } from './schema'

interface Props {
  registry?: RegistryDetails
  isNew?: boolean
  onSubmit: (data: RegistryDetails) => Promise<void>
  onCancel?: () => void
}

export function RegistryForm({ registry, isNew = false, onSubmit, onCancel }: Props) {
  const [isEditing, setIsEditing] = useState(isNew)
  const readOnly = !isEditing && !isNew

  const formHook = useForm<RegistryDetails>({ defaultValues: registry })
  const register = registerFunc(formHook.register, registryDetails)

  async function handleSubmit(data: RegistryDetails) {
    await onSubmit(data)
    if (isNew) {
      navigate(routes.registryList)
      toast.success('Registry added successfully')
    } else {
      setIsEditing(false)
      toast.success('Registry updated successfully')
    }
  }

  function handleCancel() {
    if (isNew) navigate(routes.registryList)
    else setIsEditing(false)
    formHook.reset()
    onCancel?.()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Registry Details</CardTitle>
      </CardHeader>

      <Form handleSubmit={handleSubmit} hooks={formHook} schema={registryDetails}>
        <CardContent className="space-y-6">
          <Input label="Registry Name" readOnly={readOnly} {...register('name')} />

          <Select<RegistryDetails> name="type" label="Registry Type" readOnly={readOnly} options={registryTypes} />

          <Input label="Registry URL" readOnly={readOnly} {...register('url')} />

          <div className="flex items-center gap-2">
            <Label htmlFor="isPrivate">Private Registry</Label>
            <Switch readOnly={readOnly} {...register('isPrivate')} />
          </div>

          <DependentField<RegistryDetails>
            fieldNames={['userName', 'token']}
            watch={[['isPrivate'], (isPrivate) => isPrivate == true]}
            render={() => (
              <>
                <Input label="Username" readOnly={readOnly} {...register('userName')} />
                <SecretInput label="Password / Access Token" readOnly={readOnly} {...register('token')} />
              </>
            )}
          />
        </CardContent>

        <CardFooter className="justify-end border-t pt-6">
          {!isNew && !isEditing && (
            <Button type="button" onClick={() => setIsEditing(true)} variant="outline">
              <RrPencil className="mr-2 size-4" />
              Edit Registry
            </Button>
          )}

          {(isNew || isEditing) && (
            <div className="flex w-full justify-end gap-2">
              <Button type="button" onClick={handleCancel} variant="outline" title="Cancel" />
              <SubmitButton>
                <Save className="mr-2 size-4" />
                {isNew ? 'Create' : 'Save'}
              </SubmitButton>
            </div>
          )}
        </CardFooter>
      </Form>
    </Card>
  )
}
