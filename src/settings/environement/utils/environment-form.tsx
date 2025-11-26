// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/env-vars/env-input'
import { EnvInput } from 'app/env-vars/env-input/schema'
import { routes } from 'app/shared/route-paths'
import { useForm, UseFormReturn } from 'core/form'
import { Form, SubmitButton } from 'core/form/components'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Save } from 'icons/lucide-react'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { useState } from 'react'
import { Badge } from 'ui/basic/badge'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'ui/basic/card'
import { Checkbox } from 'ui/inputs/checkbox'
import { InputError } from 'ui/inputs/error'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { envDetail, EnvDetail } from './schema'

interface Props {
  environment?: EnvDetail
  isNew?: boolean
  onSubmit: (data: EnvDetail) => Promise<void>
}

export function EnvironmentForm({ isNew = false, ...props }: Props) {
  const [isEditing, setIsEditing] = useState(isNew)

  const formCtx = useForm<EnvDetail>(envDetail, { defaultValues: props.environment })
  const { register, ...formHook } = formCtx.hooks
  const isProd = formHook.watch('prod')
  const readOnly = !isEditing && !isNew

  async function handleSubmit(data: EnvDetail) {
    await props.onSubmit(data)
    if (isNew) {
      navigate(routes.environmentList)
      toast.success('Environment created successfully')
    } else {
      setIsEditing(false)
      toast.success('Environment updated successfully')
    }
  }

  function handleCancel() {
    if (isNew) navigate(routes.environmentList)
    else setIsEditing(false)
    formHook.reset()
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

      <CardContent className="space-y-6">
        <Form handleSubmit={handleSubmit} ctx={formCtx}>
          <div className="mb-4 grid grid-cols-4 items-end gap-4">
            <Input
              id="env-name"
              label="Environment Name"
              {...register('name')}
              placeholder="e.g. production, staging"
              readOnly={readOnly}
              wrapClass="col-span-3"
            />

            <Label className="col-span-1 flex justify-center rounded-md p-3">
              <Checkbox {...register('prod')} disabled={readOnly} />
              <p className="mx-2 flex items-center font-medium">Is Production</p>
              <InputError<EnvDetail> name={'prod'} />
            </Label>
          </div>

          <EnvVariableInput
            formHook={formHook as unknown as UseFormReturn<EnvInput>}
            isEditing={isEditing}
            isNew={isNew}
          />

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
      </CardContent>
    </Card>
  )
}
