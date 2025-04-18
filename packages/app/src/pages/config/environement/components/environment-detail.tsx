// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { Form, InferType, schema as s, SubmitButton, useForm } from 'core/form'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Save } from 'icons/lucide-react'
import { RrAngleSmallLeft } from 'icons/rr/fi-rr-angle-small-left'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'ui/core/card'
import { AddVariableForm } from './add-variable-form'
import { ManageEnvVariables } from './manage-env-variables'
import { EnvVariable } from './query'

interface Props {
  environment?: EnvDetail
  isNew?: boolean
  onSubmit: (data: EnvDetail) => Promise<void>
  onCancel?: () => void
}

const envVars = s.object({
  key: s.string(),
  value: s.string(),
  isSecret: s.boolean(),
})

export const envDetail = s.object({
  name: s.string(),
  isProd: s.boolean().optional(),
  variables: s.array(envVars).optional(),
})

export type EnvDetail = InferType<typeof envDetail>

export function EnvironmentDetail({ environment, isNew = false, onSubmit, onCancel }: Props) {
  const [isEditing, setIsEditing] = useState(isNew)

  const formHook = useForm<EnvDetail>({ defaultValues: environment })
  const [isProd] = formHook.watch(['isProd'])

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

  function handleAddVariable(envValues: EnvVariable[]) {
    const filtered = envValues.filter((v) => v.key.trim() && v.value.trim())
    const currentVariables = formHook.getValues('variables')
    formHook.setValue('variables', [...(currentVariables ?? []), ...filtered])
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <RrAngleSmallLeft className="mr-2 size-4" />
        Back to Environments
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>
            Environment Details
            {isProd && (
              <Badge variant="destructive" className="ml-3">
                Production
              </Badge>
            )}
          </CardTitle>
        </CardHeader>

        <Form handleSubmit={handleSubmit} hooks={formHook} schema={envDetail}>
          <CardContent className="space-y-6">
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
                  {isNew ? 'Create' : 'Save'}
                </SubmitButton>
              </div>
            )}
          </CardFooter>
        </Form>

        {(isEditing || isNew) && <AddVariableForm onAddVariable={handleAddVariable} />}
      </Card>
    </div>
  )
}
