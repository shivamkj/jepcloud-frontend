// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { toast } from '@/hooks/use-toast'
import { useFieldArray, useForm } from 'core/form'
import { useMutation, useQuery } from 'core/react-query'
import { wait } from 'core/utils'
import { AlertCircle, Check, Edit, Eye, EyeOff, Plus, Save, Search, Trash2, X } from 'icons/lucide-react'
import React, { useEffect, useState } from 'react'
import { Badge } from 'ui/basic/badge'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { Table } from 'ui/basic/table'
import { Checkbox } from 'ui/inputs/checkbox'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { SelectRaw } from 'ui/inputs/select'
import { Switch } from 'ui/inputs/switch'
import { AlertDanger } from 'ui/notify/alert'

// TODO: UNUSED COMPONENT

interface Environment {
  name: string
  id: string
}

interface EnvVariableValue {
  value: string
  environments: string[] // Array of environment IDs this value applies to
}

interface EnvVariable {
  varId: string
  key: string
  values: EnvVariableValue[]
  isSecret: boolean
}

interface EnvironmentVariablesProps {
  environments: Environment[]
  projectId: string
  mode: 'view' | 'edit' | 'add'
}

async function fetchEnvironmentVariables(_: string) {
  await wait(500)

  // Mock API call
  return [
    {
      varId: '1',
      key: 'DATABASE_URL',
      values: [
        { value: 'postgres://prod-db', environments: ['prod'] },
        { value: 'postgres://staging-dev-db', environments: ['staging', 'dev'] },
      ],
      isSecret: true,
    },
    {
      varId: '2',
      key: 'API_KEY',
      values: [{ value: 'shared-api-key', environments: ['prod', 'staging', 'dev'] }],
      isSecret: true,
    },
  ] as EnvVariable[]
}

export function EnvironmentVariablesManager({ environments, projectId, mode = 'view' }: EnvironmentVariablesProps) {
  const [currentMode, setCurrentMode] = useState(mode)
  const [showSecrets, setShowSecrets] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingVariableId, setEditingVariableId] = useState<string | null>(null)
  const [validationErrors, setValidationErrors] = useState<Record<string, string[] | undefined>>({})

  const { data: variables = [], isLoading } = useQuery({
    queryKey: ['env-variables', projectId],
    queryFn: () => fetchEnvironmentVariables(projectId),
    enabled: currentMode !== 'add',
  })

  const formHook = useForm({
    defaultValues: { variables: currentMode === 'add' ? [] : variables },
  })
  const { control, handleSubmit, reset, getValues, register } = formHook
  // const register = registerFunc(formHook.register, {})

  const { fields, append, remove, update } = useFieldArray({ control, name: 'variables' })

  const envVars = getValues('variables')

  // Reset form when variables data changes
  useEffect(() => {
    if (currentMode !== 'add' && variables.length > 0) {
      reset({ variables })
    }
  }, [variables, reset, currentMode])

  // Validate variables whenever they change
  useEffect(() => {
    const newValidationErrors: Record<string, string[]> = {}

    envVars.forEach((variable) => {
      const errors: string[] = []

      // Check if variable has a key
      if (!variable.key.trim()) {
        errors.push('Variable name is required')
      }

      // Check if all values have at least one environment
      const valuesWithoutEnvironments = variable.values.filter((v) => v.environments.length === 0)

      if (valuesWithoutEnvironments.length > 0) {
        errors.push(`${valuesWithoutEnvironments.length} value(s) not assigned to any environment`)
      }

      // Check if all environments are covered
      const coveredEnvironments = new Set<string>()
      variable.values.forEach((value) => {
        value.environments.forEach((envId) => {
          coveredEnvironments.add(envId)
        })
      })

      const missingEnvironments = environments.filter((env) => !coveredEnvironments.has(env.id))
      if (missingEnvironments.length > 0) {
        errors.push(`Missing values for: ${missingEnvironments.map((e) => e.name).join(', ')}`)
      }

      // Check if any environment is assigned to multiple values
      const envAssignmentCount: Record<string, number> = {}
      variable.values.forEach((value) => {
        value.environments.forEach((envId) => {
          envAssignmentCount[envId] = (envAssignmentCount[envId] || 0) + 1
        })
      })

      const duplicateEnvs = Object.entries(envAssignmentCount)
        .filter(([_, count]) => count > 1)
        .map(([envId]) => environments.find((e) => e.id === envId)?.name ?? envId)

      if (duplicateEnvs.length > 0) {
        errors.push(`Environment(s) assigned to multiple values: ${duplicateEnvs.join(', ')}`)
      }

      if (errors.length > 0) {
        newValidationErrors[variable.varId] = errors
      }
    })

    setValidationErrors(newValidationErrors)
  }, [envVars, environments])

  const saveVariablesMutation = useMutation({
    mutationFn: async (data: { variables: EnvVariable[] }) => {
      // Mock API call
      await wait(500)
      console.log('Saving variables:', data.variables)
      return data.variables
    },
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'Environment variables saved successfully',
      })
      if (currentMode === 'add') setCurrentMode('view')
      setEditingVariableId(null)
    },
  })

  function onSubmit(data: { variables: EnvVariable[] }) {
    // Check for validation errors before submitting
    if (Object.keys(validationErrors).length > 0) {
      toast({
        title: 'Validation Error',
        description: 'Please fix all errors before saving',
        variant: 'destructive',
      })
      return
    }

    saveVariablesMutation.mutate(data)
  }

  function addNewVariable() {
    const newVarId = `new-${Date.now()}`
    append({
      varId: newVarId,
      key: '',
      values: [{ value: '', environments: [] }],
      isSecret: false,
    })
    // Set this new variable as the one being edited
    setEditingVariableId(newVarId)
  }

  function addNewValueToVariable(variableIndex: number) {
    const currentVariable = envVars[variableIndex]
    const updatedValues = [...currentVariable.values, { value: '', environments: [] }]

    update(variableIndex, { ...currentVariable, values: updatedValues })
  }

  function removeValueFromVariable(variableIndex: number, valueIndex: number) {
    const currentVariable = { ...envVars[variableIndex] }
    const updatedValues = currentVariable.values.filter((_, idx) => idx !== valueIndex)

    update(variableIndex, { ...currentVariable, values: updatedValues })
  }

  function addEnvironmentToValue(variableIndex: number, valueIndex: number, environmentId: string) {
    const currentVariable = { ...envVars[variableIndex] }

    // Check if this environment is already assigned to another value
    const isEnvAssignedElsewhere = currentVariable.values.some(
      (value, idx) => idx !== valueIndex && value.environments.includes(environmentId)
    )

    if (isEnvAssignedElsewhere) {
      // Remove the environment from other values first
      const updatedValues = currentVariable.values.map((value, idx) => {
        if (idx !== valueIndex) {
          return {
            ...value,
            environments: value.environments.filter((envId) => envId !== environmentId),
          }
        }
        return value
      })

      // Now add it to the current value
      const currentValue = { ...updatedValues[valueIndex] }
      updatedValues[valueIndex] = { ...currentValue, environments: [...currentValue.environments, environmentId] }

      update(variableIndex, { ...currentVariable, values: updatedValues })

      toast({
        title: 'Environment Reassigned',
        description: `Environment was moved from another value`,
        duration: 3000,
      })
    } else {
      // Simply add to current value if not assigned elsewhere
      const currentValue = { ...currentVariable.values[valueIndex] }
      if (!currentValue.environments.includes(environmentId)) {
        const updatedValues = [...currentVariable.values]

        updatedValues[valueIndex] = {
          ...currentValue,
          environments: [...currentValue.environments, environmentId],
        }

        update(variableIndex, { ...currentVariable, values: updatedValues })
      }
    }
  }

  function removeEnvironmentFromValue(variableIndex: number, valueIndex: number, environmentId: string) {
    const currentVariable = { ...envVars[variableIndex] }
    const currentValue = { ...currentVariable.values[valueIndex] }

    const updatedEnvironments = currentValue.environments.filter((id) => id !== environmentId)
    const updatedValues = [...currentVariable.values]

    updatedValues[valueIndex] = { ...currentValue, environments: updatedEnvironments }

    update(variableIndex, { ...currentVariable, values: updatedValues })
  }

  function toggleEditVariable(variableId: string) {
    if (editingVariableId === variableId) {
      setEditingVariableId(null)
    } else {
      setEditingVariableId(variableId)
    }
  }

  const filteredVariables = fields.filter((_, index) => {
    // Filter by search term
    if (searchTerm && !envVars[index].key.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }

    return true
  })

  function toggleMode() {
    setCurrentMode(currentMode === 'view' ? 'edit' : 'view')
    if (currentMode === 'edit') {
      // Reset form when switching back to view
      reset({ variables })
      setEditingVariableId(null)
    }
  }

  // Get available environments for a specific value (excluding those already assigned to other values)
  function getAvailableEnvironmentsForValue(variable: EnvVariable) {
    const assignedToOtherValues = new Set<string>()

    variable.values.forEach((value) => {
      value.environments.forEach((envId) => {
        assignedToOtherValues.add(envId)
      })
    })

    return environments.filter((env) => !assignedToOtherValues.has(env.id))
  }

  if (isLoading && currentMode !== 'add') {
    return <div className="flex justify-center p-8">Loading environment variables...</div>
  }

  return (
    <Card className="w-full shadow-md">
      <CardHeader className="border-b bg-gray-50">
        <div className="flex items-center justify-between">
          <CardTitle>Environment Variables</CardTitle>
          <div className="flex items-center gap-3">
            {currentMode !== 'add' && (
              <Button variant="outline" size="sm" onClick={toggleMode}>
                {currentMode === 'view' ? (
                  <>
                    <Edit className="mr-2 size-4" />
                    Edit Variables
                  </>
                ) : (
                  'Cancel'
                )}
              </Button>
            )}
            {currentMode !== 'view' && (
              <Button
                type="button"
                onClick={handleSubmit(onSubmit)}
                disabled={saveVariablesMutation.isPending}
                className="bg-green-600 hover:bg-green-700">
                <Save className="mr-2 size-4" />
                Save All Changes
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="my-6 flex items-center justify-between">
            <div className="relative w-1/3">
              <Search className="absolute left-2 top-2.5 size-4" />
              <Input
                placeholder="Search variables..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center space-x-2">
                <Switch id="show-secrets" checked={showSecrets} onChange={(e) => setShowSecrets(e.target.checked)} />
                <Label htmlFor="show-secrets" className="flex items-center">
                  {showSecrets ? <Eye className="mr-1 size-4" /> : <EyeOff className="mr-1 size-4" />}
                  {showSecrets ? 'Hide Secrets' : 'Show Secrets'}
                </Label>
              </div>
              {currentMode !== 'view' && (
                <Button type="button" onClick={addNewVariable} variant="outline" size="sm">
                  <Plus className="mr-2 size-4" />
                  Add Variable
                </Button>
              )}
            </div>
          </div>

          {filteredVariables.length === 0 ? (
            <div className="py-8 text-center">
              No environment variables found.
              {currentMode !== 'view' && " Click 'Add Variable' to create one."}
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <thead>
                  <tr>
                    <th className="w-[250px]">Variable Name</th>
                    <th>Value</th>
                    <th>Environments</th>
                    <th className="w-[100px] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVariables.map((variable, varIdx) => {
                    const actualIndex = fields.findIndex((f) => f.id === variable.id)
                    const isEditing = editingVariableId === variable.varId || currentMode === 'add'
                    const hasErrors = validationErrors[variable.id]?.length != null
                    const availableEnvs = getAvailableEnvironmentsForValue(envVars[actualIndex])

                    return (
                      <React.Fragment key={`var-group-${variable.id}`}>
                        <tr
                          key={`var-header-${variable.id}`}
                          className={`bg-gray-50 ${hasErrors ? 'border-l-4 border-red-500' : ''}`}>
                          <td className="font-medium">
                            {isEditing ? (
                              <div className="flex items-center gap-2">
                                <Input placeholder="Variable name" {...register(`variables.${actualIndex}.key`)} />
                              </div>
                            ) : (
                              <div className="flex items-center gap-2">
                                <span className="font-mono">{envVars[actualIndex].key}</span>
                                {envVars[actualIndex].isSecret && (
                                  <Badge variant="outline" className="bg-orange-100 text-orange-800">
                                    Secret
                                  </Badge>
                                )}
                              </div>
                            )}
                          </td>
                          <td colSpan={2}>
                            {isEditing ? (
                              <div className="flex items-center gap-2">
                                <div className="flex items-center space-x-2">
                                  <Checkbox
                                    id={`secret-${actualIndex}`}
                                    {...register(`variables.${actualIndex}.isSecret`)}
                                  />
                                  <Label htmlFor={`secret-${actualIndex}`}>Secret</Label>
                                </div>

                                {hasErrors && (
                                  <div className="ml-4 flex items-center rounded-md border border-red-200 bg-red-50 p-1 px-2 text-xs text-red-700">
                                    <AlertCircle className="mr-1 size-3" />
                                    <span>{validationErrors[variable.id]?.join(', ')}</span>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="flex justify-end">
                                {currentMode === 'edit' && (
                                  <button
                                    type="button"
                                    className="flex items-center"
                                    onClick={() => toggleEditVariable(variable.varId)}>
                                    <Edit className="mr-1 size-4" />
                                    Edit
                                  </button>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="text-right">
                            {isEditing && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-red-500 hover:bg-red-50 hover:text-red-700"
                                onClick={() => remove(varIdx)}>
                                <Trash2 className="mr-1 size-4" />
                                Delete
                              </Button>
                            )}
                          </td>
                        </tr>

                        {envVars[actualIndex].values.map((valueItem, valueIndex) => (
                          <tr
                            key={`${variable.id}-${valueIndex}`}
                            className={valueItem.environments.length === 0 ? 'bg-red-50' : ''}>
                            <td className="border-l-4 border-transparent" />
                            <td>
                              {isEditing ? (
                                <Input
                                  {...register(`variables.${actualIndex}.values.${valueIndex}.value`)}
                                  type={envVars[actualIndex].isSecret && !showSecrets ? 'password' : 'text'}
                                  placeholder="Value"
                                />
                              ) : (
                                <div className="flex items-center gap-2 font-mono">
                                  {envVars[actualIndex].isSecret && !showSecrets ? '••••••••••••••••' : valueItem.value}
                                </div>
                              )}
                            </td>
                            <td>
                              <div className="flex flex-wrap gap-1">
                                {valueItem.environments.map((envId) => {
                                  const env = environments.find((e) => e.id === envId)
                                  return (
                                    <Badge
                                      key={`${variable.id}-${valueIndex}-${envId}`}
                                      className="bg-primary-100 text-primary-800 hover:bg-primary-200">
                                      {env?.name}
                                      {isEditing && (
                                        <button
                                          type="button"
                                          onClick={() => removeEnvironmentFromValue(actualIndex, valueIndex, envId)}
                                          className="ml-1 hover:text-red-500">
                                          <X className="size-3" />
                                        </button>
                                      )}
                                    </Badge>
                                  )
                                })}
                                {isEditing && availableEnvs.length > 0 && (
                                  <SelectRaw
                                    options={availableEnvs.map((env) => ({
                                      value: env.id,
                                      label: env.name,
                                    }))}
                                    placeholder="Add env"
                                    onChange={(e) => addEnvironmentToValue(actualIndex, valueIndex, e as string)}
                                  />
                                )}
                                {valueItem.environments.length === 0 && isEditing && (
                                  <span className="text-xs text-red-500">Assign to at least one environment</span>
                                )}
                              </div>
                            </td>
                            <td className="text-right">
                              {isEditing && envVars[actualIndex].values.length > 1 && (
                                <Button
                                  onClick={() => removeValueFromVariable(actualIndex, valueIndex)}
                                  variant="ghost"
                                  size="sm"
                                  className="text-red-500">
                                  <Trash2 className="mr-2 size-4" />
                                  Delete Value
                                </Button>
                              )}
                            </td>
                          </tr>
                        ))}

                        {isEditing && availableEnvs.length > 0 && (
                          <tr key={`var-add-value-${variable.id}`}>
                            <td />
                            <td colSpan={3}>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => addNewValueToVariable(actualIndex)}
                                className="w-full">
                                <Plus className="mr-2 size-4" />
                                Add Another Value
                              </Button>
                            </td>
                          </tr>
                        )}

                        {isEditing && (
                          <tr key={`var-save-${variable.id}`}>
                            <td />
                            <td colSpan={3} className="border-b-2 border-gray-200">
                              <div className="flex justify-end gap-2 py-2">
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => toggleEditVariable(variable.id)}>
                                  Cancel
                                </Button>
                                <Button
                                  type="button"
                                  size="sm"
                                  onClick={() => {
                                    // Check if this variable has validation errors
                                    if (!validationErrors[variable.id]) {
                                      toggleEditVariable(variable.id)
                                      toast({
                                        title: 'Variable Updated',
                                        description: 'Remember to save all changes when done',
                                      })
                                    } else {
                                      toast({
                                        title: 'Validation Error',
                                        description: validationErrors[variable.id]?.join(', '),
                                        variant: 'destructive',
                                      })
                                    }
                                  }}
                                  className="bg-primary-600 hover:bg-primary-700"
                                  disabled={!!validationErrors[variable.id]}>
                                  <Check className="mr-1 size-4" />
                                  Save Variable
                                </Button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    )
                  })}
                </tbody>
              </Table>
            </div>
          )}

          {(currentMode === 'edit' || currentMode === 'add') && Object.keys(validationErrors).length > 0 && (
            <AlertDanger
              className="mt-4"
              title="Validation Errors"
              description="Please fix all validation errors before saving changes."
            />
          )}

          {(currentMode === 'edit' || currentMode === 'add') && (
            <div className="mt-6 flex justify-end">
              <Button
                type="button"
                onClick={handleSubmit(onSubmit)}
                disabled={saveVariablesMutation.isPending || Object.keys(validationErrors).length > 0}
                className="bg-green-600 hover:bg-green-700">
                <Save className="mr-2 size-4" />
                Save All Changes
              </Button>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
