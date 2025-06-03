// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/components/env-vars/env-variable-input'
import { EnvInput } from 'app/components/env-vars/schema'
import { routes } from 'app/utils/route-paths'
import { Form, registerFunc, SubmitButton, useForm, UseFormReturn } from 'core/form'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Save } from 'icons/lucide-react'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'ui/core/card'
import { Checkbox } from 'ui/inputs/checkbox'
import { InputError } from 'ui/inputs/error'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { envDetail, EnvDetail } from './schema'

interface Props {
  environment?: EnvDetail
  isNew?: boolean
  onSubmit: (data: EnvDetail) => Promise<void>
  onCancel?: () => void
}

export function EnvironmentForm({ environment, isNew = false, onSubmit, onCancel }: Props) {
  const [isEditing, setIsEditing] = useState(isNew)

  const formHook = useForm<EnvDetail>({ defaultValues: environment })
  const register = registerFunc(formHook.register, envDetail)
  const isProd = formHook.watch('isProd')
  const readOnly = !isEditing && !isNew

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
          <div className="grid grid-cols-4 items-end gap-4">
            <Input
              id="env-name"
              label="Environment Name"
              {...register('name')}
              placeholder="e.g. production, staging"
              readOnly={readOnly}
              wrapClass="col-span-3"
            />

            <Label className="col-span-1 flex justify-center rounded-md p-3">
              <Checkbox {...register('isProd')} disabled={readOnly} />
              <p className="mx-2 flex items-center font-medium">Is Production</p>
              <InputError name={'isProd'} />
            </Label>
          </div>

          <EnvVariableInput
            formHook={formHook as unknown as UseFormReturn<EnvInput>}
            isEditing={isEditing}
            isNew={isNew}
          />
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
    </Card>
  )
}
