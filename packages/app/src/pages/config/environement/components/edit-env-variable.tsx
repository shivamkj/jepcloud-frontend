// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useState } from 'react'
import { Button } from 'ui/core/button'
import { Checkbox } from 'ui/inputs/checkbox'
import { Input } from 'ui/inputs/input'
import { EnvironmentVariable } from './query'

interface Props {
  variable: EnvironmentVariable
  showSecrets: boolean
  onSave: (variable: EnvironmentVariable) => void
  onCancel: () => void
}

export function EditEnvVariable({ variable, showSecrets, onSave, onCancel }: Props) {
  const [editingVariable, setEditingVariable] = useState<EnvironmentVariable>({ ...variable })

  function updateEditingVariable(field: keyof EnvironmentVariable, value: string | boolean) {
    setEditingVariable({ ...editingVariable, [field]: value })
  }

  return (
    <>
      <td>
        <Input
          value={editingVariable.key || ''}
          onChange={(e) => updateEditingVariable('key', e.target.value)}
          className="w-full"
        />
      </td>
      <td>
        <Input
          value={editingVariable.value || ''}
          onChange={(e) => updateEditingVariable('value', e.target.value)}
          className="w-full font-mono text-sm"
          type={editingVariable.isSecret && !showSecrets ? 'password' : 'text'}
        />
      </td>
      <td>
        <div className="flex items-center">
          <Checkbox
            checked={editingVariable.isSecret || false}
            onChange={(e) => updateEditingVariable('isSecret', Boolean(e.currentTarget.checked))}
          />
          <span className="ml-2">Secret</span>
        </div>
      </td>
      <td>
        <div className="space-x-2 flex">
          <Button variant="outline" size="sm" type="button" onClick={(_) => onSave(editingVariable)}>
            Save
          </Button>
          <Button variant="ghost" size="sm" type="button" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </td>
    </>
  )
}
