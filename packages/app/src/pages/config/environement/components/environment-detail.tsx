// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { Form, SubmitButton, useForm } from 'core/form'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Save } from 'icons/lucide-react'
import { RrAngleSmallLeft } from 'icons/rr/fi-rr-angle-small-left'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'ui/core/card'
import { createFormSchema, InferSchemaType, s } from 'ui/inputs/schema'
import { ManageEnvVariables } from './manage-env-variables'

interface Props {
  environment?: EnvDetail
  isNew?: boolean
  isReadOnly?: boolean
  onSubmit: (data: EnvDetail) => Promise<void>
  onCancel?: () => void
}

const envVars = createFormSchema({
  key: s.string().required(),
  value: s.string().required(),
  isSecret: s.boolean().required(),
})

export const envDetail = createFormSchema({
  name: s.string().required(),
  isProd: s.boolean().required(),
  variables: s.list(envVars).required(),
})

export type EnvDetail = InferSchemaType<typeof envDetail>

export function EnvironmentDetail({ environment, isNew = false, onSubmit, onCancel }: Props) {
  const [isEditing, setIsEditing] = useState(isNew)

  const formHook = useForm<EnvDetail>({ defaultValues: environment })

  const [name, isProd] = formHook.watch(['name', 'isProd'])

  const isSubmitting = formHook.formState.isSubmitting

  async function handleSubmit(data: EnvDetail) {
    await onSubmit(data)
    if (isNew) {
      navigate(routes.environmentList)
      toast.success('Environment added successfully')
    } else {
      setIsEditing(false)
      toast.success('Environment updated successfully')
    }
  }

  function handleCancel() {
    if (isNew) navigate(routes.environmentList)
    else setIsEditing(false)
    formHook.reset()
    onCancel?.()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <RrAngleSmallLeft className="mr-2 size-4" />
        Back to Environments
      </Button>

      <Form handleSubmit={handleSubmit} hooks={formHook} schema={envDetail}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {isNew ? 'Create New Environment' : `Environment: ${name}`}
                {isProd && (
                  <Badge variant="destructive" className="ml-3">
                    Production
                  </Badge>
                )}
              </CardTitle>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col gap-y-6">
            <ManageEnvVariables isEditing={isEditing} isNew={isNew} formHook={formHook} />
          </CardContent>

          <CardFooter className="justify-end border-t pt-6">
            {!isNew && !isEditing && (
              <Button type="button" onClick={() => setIsEditing(true)} variant="outline">
                <RrPencil className="mr-2 size-4" />
                Edit Environment
              </Button>
            )}

            {(isNew || isEditing) && (
              <div className="flex w-full justify-end gap-2">
                <Button type="button" onClick={handleCancel} variant="outline" title="Cancel" />
                <SubmitButton>
                  <Save className="mr-2 size-4" />
                  {isSubmitting ? 'Saving...' : isNew ? 'Create' : 'Save'}
                </SubmitButton>
              </div>
            )}
          </CardFooter>
        </Card>
      </Form>
    </div>
  )
}
