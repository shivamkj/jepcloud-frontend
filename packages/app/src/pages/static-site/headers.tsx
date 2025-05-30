// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Form, InferType, s, useFieldArray, useForm } from 'core/form'
import { AlertCircle, Plus, Save, Trash2 } from 'icons/lucide-react'
import { useReducer, useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'ui/core/card'
import { useFormHook, useWatch } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { AlertDefault } from 'ui/notify/alert'
import { clsxJoin } from 'ui/utils'

const pathConfig = s.object({
  _id: s.string(),
  path: s.string(),
  headers: s.array(
    s.object({
      id: s.string(),
      name: s.string(),
      value: s.string(),
    })
  ),
})

const headerSchema = s.object({
  pathConfigs: s.array(pathConfig),
})

type FormType = InferType<typeof headerSchema>
type PathConfig = InferType<typeof pathConfig>

export default function HeadersConfigPage() {
  const [activeTab, setActiveTab] = useState('1')
  const [, forceUpdate] = useReducer((x: number) => x + 1, 0)

  const formHook = useForm<FormType>({
    defaultValues: {
      pathConfigs: [
        {
          _id: '1',
          path: '/assets/*',
          headers: [
            { id: 'h1', name: 'Cache-Control', value: 'max-age=31536000' },
            { id: 'h2', name: 'X-Frame-Options', value: 'DENY' },
          ],
        },
        {
          _id: '2',
          path: '/api/*',
          headers: [
            { id: 'h3', name: 'Content-Type', value: 'application/json' },
            { id: 'h4', name: 'X-Content-Type-Options', value: 'DENY' },
          ],
        },
      ],
    },
  })

  const { control } = formHook
  const { fields, append, remove } = useFieldArray({ control, name: 'pathConfigs' })
  const pathConfigs = formHook.getValues('pathConfigs')

  function addNewPathConfig() {
    const newId = String(Date.now())
    append({ _id: newId, path: '/new-path/*', headers: [] })
    setActiveTab(newId)
  }

  function removePathConfig(index: number) {
    remove(index)
    const pathConfigs = formHook.getValues('pathConfigs') // get latest value (after update)
    if (pathConfigs.length > 0) setActiveTab(pathConfigs[0]._id)
  }

  function addHeader(pathIndex: number) {
    const currentPath = `pathConfigs.${pathIndex}.headers`
    // @ts-expect-error
    formHook.setValue(currentPath, [...formHook.getValues(currentPath), { id: `h${Date.now()}`, name: '', value: '' }])
    forceUpdate()
  }

  function removeHeader(pathIndex: number, headerIndex: number) {
    const currentHeaders = [...formHook.getValues(`pathConfigs.${pathIndex}.headers`)]
    currentHeaders.splice(headerIndex, 1)
    formHook.setValue(`pathConfigs.${pathIndex}.headers`, currentHeaders)
    forceUpdate()
  }

  function onSubmit(data: { pathConfigs: PathConfig[] }) {
    console.log('Saving configurations:', data.pathConfigs)
    // Here you would typically send the data to your backend
  }

  return (
    <div className="container mx-auto max-w-5xl py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">HTTP Headers Configuration</h1>
        <p className="mt-2">Configure custom HTTP headers for different paths in your application.</p>
      </div>

      <AlertDefault
        className="mb-6"
        title="Tip"
        description="Use wildcards like /* to apply headers to all files within a directory. Headers are applied in the order they are defined."
      />

      <Form handleSubmit={onSubmit} hooks={formHook} schema={headerSchema}>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Path Configurations</h2>
          <Button type="submit" className="bg-green-600 hover:bg-green-700">
            <Save className="mr-2 size-4" />
            Save Changes
          </Button>
        </div>

        <div className="w-full">
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-medium">Available Paths</h3>
              <Button type="button" variant="outline" onClick={addNewPathConfig} size="sm">
                <Plus className="mr-1 size-4" /> Add Path
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {pathConfigs.map((config, index) => (
                <button
                  key={config._id}
                  type="button"
                  onClick={() => setActiveTab(config._id)}
                  className={clsxJoin(
                    'mb-2 flex items-center rounded-md border px-4 py-2 transition-colors',
                    'focus:ring-primary/20 focus:outline-none focus:ring-2',
                    activeTab === config._id ? 'border-primary bg-primary/5 text-primary font-medium' : 'border-border'
                  )}>
                  {<PathName index={index} />}
                </button>
              ))}
            </div>
          </div>

          {fields.map((config, pathIndex) => (
            <div key={config.id} className={clsxJoin('mt-0', activeTab === config._id ? 'block' : 'hidden')}>
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle>Path Configuration</CardTitle>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removePathConfig(pathIndex)}
                      className="text-red-500 hover:bg-red-50 hover:text-red-700">
                      <Trash2 className="mr-1 size-4" /> Remove
                    </Button>
                  </div>
                  <CardDescription>Configure headers for a specific URL path pattern</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-2 block text-sm font-medium">Path Pattern</label>
                      <Input
                        {...formHook.register(`pathConfigs.${pathIndex}.path`)}
                        placeholder="/example/*"
                        className="w-full"
                      />
                      <p className="mt-1 text-sm">Use /* for wildcard matching</p>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <label className="text-sm font-medium">Headers</label>
                        <Button type="button" variant="outline" size="sm" onClick={() => addHeader(pathIndex)}>
                          <Plus className="mr-1 size-3" /> Add Header
                        </Button>
                      </div>

                      {pathConfigs[pathIndex]?.headers.length === 0 ? (
                        <div className="rounded-md border border-dashed py-8 text-center">
                          <AlertCircle className="mx-auto mb-2 size-6" />
                          <p className="text-sm">No headers configured yet</p>
                          <Button type="button" variant="link" onClick={() => addHeader(pathIndex)} className="mt-2">
                            Add your first header
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {pathConfigs[pathIndex]?.headers.map((header, headerIndex) => (
                            <div key={header.id} className="flex items-center gap-3 rounded-md border p-3">
                              <div className="flex-1">
                                <Input
                                  {...formHook.register(`pathConfigs.${pathIndex}.headers.${headerIndex}.name`)}
                                  placeholder="Header name"
                                  className="w-full"
                                />
                              </div>
                              <div className="flex-1">
                                <Input
                                  {...formHook.register(`pathConfigs.${pathIndex}.headers.${headerIndex}.value`)}
                                  placeholder="Header value"
                                  className="w-full"
                                />
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => removeHeader(pathIndex, headerIndex)}
                                className="text-red-500 hover:bg-red-50 hover:text-red-700">
                                <Trash2 className="size-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </Form>
    </div>
  )
}

// Separate Component to isolate render
function PathName({ index }: { index: number }) {
  const { control, getValues } = useFormHook<FormType>()
  const path = useWatch({ control, name: `pathConfigs.${index}.path` })
  const headers = getValues(`pathConfigs.${index}.headers`)
  return (
    <>
      <span>{path}</span>
      <Badge variant="outline" className="ml-2 text-xs">
        {headers.length}
      </Badge>
    </>
  )
}
