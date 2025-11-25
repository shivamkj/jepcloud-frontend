// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/env-vars/env-input'
import { EnvInput, envInput } from 'app/env-vars/env-input/schema'
import { InferType, s, useForm, UseFormReturn } from 'fe/core/form'
import { Form, SubmitButton } from 'fe/core/form/components'
import { Save } from 'fe/icons/lucide-react'
import { RrPencil } from 'fe/icons/rr/fi-rr-pencil'
import { Button } from 'fe/ui/basic/button'
import { Card, CardContent, CardFooter, CardHeader } from 'fe/ui/basic/card'
import { useState } from 'react'

const envVal = s.object({
  ...envInput.shape
})

type EnvVal = InferType<typeof envVal>

export default function EnvVars() {
  const formCtx = useForm<EnvVal>(envVal)
  const [editEnvVal, setEditEnvVal] = useState(false)

  function handleCancel() {
    formCtx.hooks.reset()
    setEditEnvVal(false)
  }

  function onSubmit(data: EnvVal) {
    console.log(data)
    setEditEnvVal(false)
  }

  return (
    <div className="space-y-4">
      <Form ctx={formCtx} handleSubmit={onSubmit}>
        <Card>
          <CardHeader title="Environment Variables" />
          <CardContent>
            <EnvVariableInput
              formHook={formCtx.hooks as unknown as UseFormReturn<EnvInput>}
              isEditing={editEnvVal}
              isNew={false}
            />
          </CardContent>

          <CardFooter className="justify-end border-t pt-6">
            {!editEnvVal && (
              <Button type="button" onClick={() => setEditEnvVal(true)} variant="outline">
                <RrPencil className="mr-2 size-4" />
                Edit Environment
              </Button>
            )}

            {editEnvVal && (
              <div className="flex w-full justify-end gap-2">
                <Button type="button" onClick={handleCancel} variant="outline" title="Cancel" />
                <SubmitButton>
                  <Save className="mr-2 size-4" />
                  Save
                </SubmitButton>
              </div>
            )}
          </CardFooter>
        </Card>
      </Form>

      <Card>
        <CardHeader title="Environment Groups" />
      </Card>
    </div>
  )
}
