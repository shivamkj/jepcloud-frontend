// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useState } from 'react'
import { Button } from 'ui/core/button'
import { Checkbox } from 'ui/inputs/checkbox'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'

interface Params {
  onAddVariable: (key: string, value: string, isSecret: boolean) => void
}

export function AddVariableForm({ onAddVariable }: Params) {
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
        <Input
          placeholder="Variable name"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          wrapClass="col-span-4"
        />
        <Input
          placeholder="Variable value"
          wrapClass="col-span-4"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={isSecret ? 'secure-input' : ''}
        />

        <Label className="col-span-2 flex items-center gap-1">
          <Checkbox checked={isSecret} onChange={(e) => setIsSecret(e.target.checked)} />
          <p className="flex items-center">Secret</p>
        </Label>

        <Button onClick={handleAdd} disabled={!key.trim() || !value.trim()} className="col-span-2 w-full">
          Add
        </Button>
      </div>
    </div>
  )
}
