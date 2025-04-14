// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Form, registerFunc, SubmitButton, useForm } from 'core/form'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Eye, EyeOff, Save } from 'icons/lucide-react'
import { RrAngleSmallLeft } from 'icons/rr/fi-rr-angle-small-left'
import { RrDisk } from 'icons/rr/fi-rr-disk'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { RrTrash } from 'icons/rr/fi-rr-trash'
import { useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'ui/core/card'
import { Table } from 'ui/core/table'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { createFormSchema, InferSchemaType, s } from 'ui/inputs/schema'
import { Select } from 'ui/inputs/select'

interface EnvironmentDetailProps {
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

const envDetail = createFormSchema({
  name: s.string().required(),
  type: s.string().required(),
  variables: s.list(envVars).required(),
})

export type EnvDetail = InferSchemaType<typeof envDetail>

export function EnvironmentDetail({ environment, isNew = false, onSubmit, onCancel }: EnvironmentDetailProps) {
  const [showSecrets, setShowSecrets] = useState(false)
  const [isEditing, setIsEditing] = useState(isNew)

  const formHook = useForm<EnvDetail>({
    defaultValues: environment,
  })
  const register = registerFunc(formHook.register, envDetail)

  const formValues = formHook.watch()
  const {
    setValue,
    formState: { isSubmitting },
  } = formHook
  // eslint-disable-next-line
  const variables = formValues.variables ?? []

  function handleAddVariable(key: string, value: string, isSecret: boolean) {
    if (!key.trim() || !value.trim()) return

    setValue('variables', [...variables, { key: key.trim(), value: value.trim(), isSecret }])
  }

  function handleDeleteVariable(index: number) {
    const newVariables = [...variables]
    newVariables.splice(index, 1)
    setValue('variables', newVariables)
  }

  async function handleFormSubmit(data: EnvDetail) {
    try {
      await onSubmit(data)
      if (isNew) {
        navigate('/environments')
        toast.success('Environment added successfully')
      } else {
        setIsEditing(false)
        toast.success('Environment updated successfully')
      }
    } catch (error) {
      console.error('Failed to save environment:', error)
    }
  }

  function handleCancel() {
    if (isNew) {
      navigate('/environments')
    } else {
      setIsEditing(false)
    }
    onCancel?.()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <RrAngleSmallLeft className="mr-2 size-4" />
        Back to Environments
      </Button>

      <Form handleSubmit={handleFormSubmit} hooks={formHook} schema={envDetail}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {isNew ? 'Create New Environment' : `Environment: ${formValues.name}`}
                {formValues.type === 'production' && (
                  <Badge variant="destructive" className="ml-3">
                    Production
                  </Badge>
                )}
              </CardTitle>

              {!isNew && !isEditing && (
                <Button type="button" onClick={() => setIsEditing(true)} variant="outline">
                  <RrPencil className="mr-2 size-4" />
                  Edit Environment
                </Button>
              )}

              {(isNew || isEditing) && (
                <div className="flex gap-2">
                  <Button type="button" onClick={handleCancel} variant="outline">
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    <RrDisk className="mr-2 size-4" />
                    {isSubmitting ? 'Saving...' : isNew ? 'Create' : 'Save'}
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-y-6">
            <div className="grid gap-4">
              <Input
                id="env-name"
                label="Environment Name"
                {...register('name')}
                placeholder="e.g. production, staging"
                readOnly={!isEditing && !isNew}
              />
            </div>

            <div className="grid gap-4">
              <Select<EnvDetail>
                name="type"
                label="Environment Type"
                disabled={!isEditing && !isNew}
                placeholder="Select environment type"
                options={[
                  { value: 'production', label: 'Production' },
                  { value: 'staging', label: 'Staging' },
                  { value: 'development', label: 'Development' },
                ]}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Environment Variables</h3>
                {!isEditing && !isNew && variables.some((v) => v.isSecret) && (
                  <Button type="button" variant="ghost" size="sm" onClick={() => setShowSecrets(!showSecrets)}>
                    {showSecrets ? (
                      <>
                        <EyeOff className="mr-2 size-4" />
                        Hide Secrets
                      </>
                    ) : (
                      <>
                        <Eye className="mr-2 size-4" />
                        Show Secrets
                      </>
                    )}
                  </Button>
                )}
              </div>

              {variables.length === 0 ? (
                <div className="py-4 text-center text-gray-500">No environment variables configured</div>
              ) : (
                <Table>
                  <thead>
                    <tr>
                      <th>Key</th>
                      <th>Value</th>
                      <th>Type</th>
                      {(isEditing || isNew) && <th className="w-[100px]">Actions</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {variables.map((variable, index) => (
                      <tr key={`${variable.key}-${index}`}>
                        <td className="font-medium">{variable.key}</td>
                        <td className="font-mono text-sm">
                          {variable.isSecret && !showSecrets ? '*******************' : variable.value}
                        </td>
                        <td>
                          {variable.isSecret ? (
                            <Badge variant="secondary">Secret</Badge>
                          ) : (
                            <Badge variant="outline">Normal</Badge>
                          )}
                        </td>
                        {(isEditing || isNew) && (
                          <td>
                            <Button variant="ghost" size="sm" type="button" onClick={() => handleDeleteVariable(index)}>
                              <RrTrash className="size-4 text-red-500" />
                            </Button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}

              {(isEditing || isNew) && <AddVariableForm onAddVariable={handleAddVariable} />}
            </div>
          </CardContent>
          {(isNew || isEditing) && (
            <CardFooter className="border-t pt-6">
              <div className="flex w-full justify-end gap-2">
                <Button type="button" onClick={handleCancel} variant="outline">
                  Cancel
                </Button>
                <SubmitButton>
                  <Save className="mr-2 size-4" />
                  {isSubmitting ? 'Saving...' : isNew ? 'Create' : 'Save'}
                </SubmitButton>
                {/* <Button type="submit" disabled={isSubmitting} className="w-32">
              </Button> */}
              </div>
            </CardFooter>
          )}
        </Card>
      </Form>
    </div>
  )
}

interface AddVariableFormParams {
  onAddVariable: (key: string, value: string, isSecret: boolean) => void
}

function AddVariableForm({ onAddVariable }: AddVariableFormParams) {
  const [key, setKey] = useState('')
  const [value, setValue] = useState('')
  const [isSecret, setIsSecret] = useState(false)

  function handleAdd() {
    onAddVariable(key, value, isSecret)
    setKey('')
    setValue('')
    setIsSecret(false)
  }

  return (
    <div className="border-t pt-4">
      <h4 className="mb-3 text-sm font-medium">Add New Variable</h4>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-4">
          <Input placeholder="Variable name" value={key} onChange={(e) => setKey(e.target.value)} />
        </div>
        <div className="col-span-4">
          <Input
            placeholder="Variable value"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            type={isSecret ? 'password' : 'text'}
          />
        </div>
        <div className="col-span-2 flex items-center">
          <Label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isSecret}
              onChange={(e) => setIsSecret(e.target.checked)}
              className="size-4"
            />
            Secret
          </Label>
        </div>
        <div className="col-span-2">
          <Button onClick={handleAdd} disabled={!key.trim() || !value.trim()} className="w-full">
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}
