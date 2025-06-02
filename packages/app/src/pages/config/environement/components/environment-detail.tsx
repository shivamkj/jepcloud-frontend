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
import { AddVariableForm } from './add-variable-form'
import { ManageEnvVariables } from './manage-env-variables'
import { envDetail, EnvDetail, EnvVariable } from './schema'

interface Props {
  environment?: EnvDetail
  isNew?: boolean
  onSubmit: (data: EnvDetail) => Promise<void>
  onCancel?: () => void
}

export function EnvironmentDetail({ environment, isNew = false, onSubmit, onCancel }: Props) {
  const [isEditing, setIsEditing] = useState(isNew)

  const formHook = useForm<EnvDetail>({ defaultValues: environment })
  const isProd = formHook.watch('isProd')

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
    const currentVariables = formHook.getValues('variables') ?? []

    // Create a map of existing variables for quick lookup
    const variableMap = new Map(currentVariables.map((v) => [v.key, v]))
    // Update existing keys or add new ones
    filtered.forEach((variable) => variableMap.set(variable.key, variable))

    // Convert map back to array
    formHook.setValue('variables', Array.from(variableMap.values()))
  }

  return (
    <>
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
    </>
  )
}
