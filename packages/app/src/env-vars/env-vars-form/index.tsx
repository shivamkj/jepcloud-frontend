// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { AddVariableForm } from 'app/env-vars/env-vars-form/add-variable-form'
import { Eye, EyeOff, Pencil } from 'icons/lucide-react'
import { RrTrash } from 'icons/rr/fi-rr-trash'
import { useState } from 'react'
import { Badge } from 'ui/basic/badge'
import { Button } from 'ui/basic/button'
import { Table } from 'ui/basic/table'
import { UseFormReturn, useWatch } from 'ui/form'
import { EditEnvVariable } from './edit-env-variable'
import { EnvInput, EnvVariable } from './schema'

interface Props {
  isEditing: boolean
  isNew: boolean
  formHook: UseFormReturn<EnvInput>
}

export function EnvVariableInput({ isEditing, isNew, formHook }: Props) {
  const [showSecrets, setShowSecrets] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  const variables = useWatch({ control: formHook.control, name: 'variables' }) ?? []

  function handleDeleteVariable(index: number) {
    const newVariables = [...variables]
    newVariables.splice(index, 1)
    formHook.setValue('variables', newVariables)
  }

  function handleSaveEdit(updatedVariable: EnvVariable) {
    if (editingIndex == null) return
    const newVariables = [...variables]
    newVariables[editingIndex] = updatedVariable
    formHook.setValue('variables', newVariables)
    setEditingIndex(null)
  }

  return (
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
                        <Button variant="ghost" size="sm" type="button" onClick={() => setEditingIndex(index)}>
                          <Pencil className="size-4 text-primary-500" />
                        </Button>
                        <Button variant="ghost" size="sm" type="button" onClick={() => handleDeleteVariable(index)}>
                          <RrTrash className="size-4 text-red-500" />
                        </Button>
                      </td>
                    )}
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {(isEditing || isNew) && <AddVariableForm formHook={formHook} />}
    </div>
  )
}
