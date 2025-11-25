// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Button } from 'fe/ui/basic/button'
import { buttonVariants } from 'fe/ui/basic/button-style'
import { UseFormReturn } from 'fe/ui/form'
import { Checkbox } from 'fe/ui/inputs/checkbox'
import { Input } from 'fe/ui/inputs/input'
import { Label } from 'fe/ui/inputs/label'
import { Textarea } from 'fe/ui/inputs/text-area'
import { useState } from 'react'
import { EnvInput, EnvVariable } from './schema'

interface Props {
  formHook: UseFormReturn<EnvInput>
}

export function AddVariableForm({ formHook }: Props) {
  const [key, setKey] = useState('')
  const [value, setValue] = useState('')
  const [isSecret, setIsSecret] = useState(false)
  const [showImport, setShowImport] = useState(false)
  const [bulkEnvText, setBulkEnvText] = useState('')

  function onAddVariable(envValues: EnvVariable[]) {
    const filtered = envValues.filter((v) => v.key.trim() && v.value.trim())
    const currentVariables = formHook.getValues('vars') ?? []

    // Create a map of existing variables for quick lookup
    const variableMap = new Map(currentVariables.map((v) => [v.key, v]))
    // Update existing keys or add new ones
    filtered.forEach((variable) => variableMap.set(variable.key, variable))

    // Convert map back to array
    formHook.setValue('vars', Array.from(variableMap.values()))
  }

  function handleAdd() {
    onAddVariable([{ key, value, secret: isSecret }])
    setKey('')
    setValue('')
    setIsSecret(false)
  }

  async function handleImport() {
    const { parseEnvFile } = await import('external-lib/env')
    const variables = parseEnvFile(bulkEnvText)
    const envValues = Object.entries(variables).map(([key, value]) => ({ key, value, secret: false }))
    onAddVariable(envValues)

    setBulkEnvText('')
    setShowImport(false)
  }

  return (
    <div className="border-t p-6 pt-8">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-medium">Add New Variable</h4>
        <Button variant="outline" size="sm" onClick={() => setShowImport(!showImport)}>
          {showImport ? 'Single Entry' : 'Import .env'}
        </Button>
      </div>

      {!showImport ? (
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
            Secret
          </Label>

          <Button onClick={handleAdd} disabled={!key.trim() || !value.trim()} className="col-span-2 w-full">
            Add
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <Textarea
            id="env-content"
            label="Paste .env content or upload file"
            className="h-32 w-full"
            placeholder="KEY=value
ANOTHER_KEY=another_value"
            value={bulkEnvText}
            onChange={(e) => setBulkEnvText(e.target.value)}
          />

          <div className="flex gap-4">
            <Label htmlFor="env-file" className={buttonVariants({ variant: 'outline', className: 'flex-1' })}>
              <input
                type="file"
                id="env-file"
                className="hidden"
                accept=".env,.txt"
                onChange={(e) => handleUpload(e, setBulkEnvText)}
              />
              Upload .env file
            </Label>

            <Button onClick={handleImport} disabled={!bulkEnvText.trim()} className="flex-1" title="Import Variables" />
          </div>
        </div>
      )}
    </div>
  )
}

function handleUpload(e: React.ChangeEvent<HTMLInputElement>, setTextValue: (value: string) => void) {
  const file = e.target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (event) => {
    const content = event.target?.result
    if (content == null) return
    setTextValue(content as string)
  }
  reader.readAsText(file)
}
