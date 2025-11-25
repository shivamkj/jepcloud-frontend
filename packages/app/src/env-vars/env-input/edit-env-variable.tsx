// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Button } from 'fe/ui/basic/button'
import { Checkbox } from 'fe/ui/inputs/checkbox'
import { Input } from 'fe/ui/inputs/input'
import { useState } from 'react'
import { EnvVariable } from './schema'

interface Props {
  variable: EnvVariable
  showSecrets: boolean
  onSave: (variable: EnvVariable) => void
  onCancel: () => void
}

export function EditEnvVariable({ variable, showSecrets, onSave, onCancel }: Props) {
  const [editingVariable, setEditingVariable] = useState<EnvVariable>({ ...variable })

  function updateEditingVariable(field: keyof EnvVariable, value: string | boolean) {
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
          type={editingVariable.secret && !showSecrets ? 'password' : 'text'}
        />
      </td>
      <td>
        <div className="flex items-center">
          <Checkbox
            checked={editingVariable.secret || false}
            onChange={(e) => updateEditingVariable('secret', e.currentTarget.checked)}
          />
          <span className="ml-2">Secret</span>
        </div>
      </td>
      <td>
        <div className="flex space-x-2">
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
