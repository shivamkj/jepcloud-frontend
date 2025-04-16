// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { registerFunc } from 'core/form'
import { Eye, EyeOff, Pencil } from 'icons/lucide-react'
import { RrTrash } from 'icons/rr/fi-rr-trash'
import { useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { Table } from 'ui/core/table'
import { UseFormReturn } from 'ui/form'
import { Checkbox } from 'ui/inputs/checkbox'
import { InputError } from 'ui/inputs/error'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { EditEnvVariable } from './edit-env-variable'
import { EnvDetail, envDetail } from './environment-detail'
import { EnvironmentVariable } from './query'

interface Props {
  isEditing: boolean
  isNew: boolean
  formHook: UseFormReturn<EnvDetail>
}

export function ManageEnvVariables({ isEditing, isNew, formHook }: Props) {
  const [showSecrets, setShowSecrets] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  const register = registerFunc(formHook.register, envDetail)
  const formValues = formHook.watch(['variables'])
  // eslint-disable-next-line
  const variables = formValues[0] ?? []

  function handleDeleteVariable(index: number) {
    const newVariables = [...variables]
    newVariables.splice(index, 1)
    formHook.setValue('variables', newVariables)
  }

  function handleSaveEdit(updatedVariable: EnvironmentVariable) {
    if (editingIndex == null) return
    const newVariables = [...variables]
    newVariables[editingIndex] = updatedVariable
    formHook.setValue('variables', newVariables)
    setEditingIndex(null)
  }

  return (
    <>
      <div className="grid grid-cols-4 items-end gap-4">
        <Input
          id="env-name"
          label="Environment Name"
          {...register('name')}
          placeholder="e.g. production, staging"
          readOnly={!isEditing && !isNew}
          wrapClass="col-span-3"
        />

        <Label className="col-span-1 flex justify-center rounded-md p-3">
          <Checkbox {...register('isProd')} disabled={!isEditing && !isNew} />
          <p className="mx-2 flex items-center font-medium">Is Production</p>
          <InputError name={'isProd'} />
        </Label>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Environment Variables</h3>
          {!isEditing && !isNew && variables.some((v) => v.isSecret) && (
            <Button type="button" variant="ghost" size="sm" onClick={() => setShowSecrets(!showSecrets)}>
              {showSecrets ? <EyeOff className="mr-2 size-4" /> : <Eye className="mr-2 size-4" />}
              {showSecrets ? 'Hide Secrets' : 'Show Secrets'}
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
                {(isEditing || isNew) && <th className="w-32">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {variables.map((variable, index) => (
                <tr key={`${variable.key}-${index}`}>
                  {editingIndex === index ? (
                    <EditEnvVariable
                      variable={variable}
                      showSecrets={showSecrets}
                      onSave={handleSaveEdit}
                      onCancel={() => setEditingIndex(null)}
                    />
                  ) : (
                    <>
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
                          <div className="space-x-2 flex">
                            <Button variant="ghost" size="sm" type="button" onClick={() => setEditingIndex(index)}>
                              <Pencil className="size-4 text-primary-500" />
                            </Button>
                            <Button variant="ghost" size="sm" type="button" onClick={() => handleDeleteVariable(index)}>
                              <RrTrash className="size-4 text-red-500" />
                            </Button>
                          </div>
                        </td>
                      )}
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>
    </>
  )
}
