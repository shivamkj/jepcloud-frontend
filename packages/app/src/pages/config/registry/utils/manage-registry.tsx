// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { Form, SubmitButton, useForm } from 'core/form'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Save } from 'icons/lucide-react'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { useState } from 'react'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'ui/core/card'
import { RegistryDetails, registryDetails } from './schema'

interface Props {
  registry?: RegistryDetails
  isNew?: boolean
  onSubmit: (data: RegistryDetails) => Promise<void>
  onCancel?: () => void
}

export function RegistryForm({ registry, isNew = false, onSubmit, onCancel }: Props) {
  const [isEditing, setIsEditing] = useState(isNew)

  const formHook = useForm<RegistryDetails>({ defaultValues: registry })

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
    isNew ? navigate(routes.registryList) : setIsEditing(false)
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
          <div>TODO</div>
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
