import { useFieldArray, useForm } from 'core/form'
import { AlertCircle, Plus, Save, Trash2 } from 'icons/lucide-react'
import { useReducer, useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'ui/core/card'
import { Input } from 'ui/inputs/input'
import { AlertDefault } from 'ui/notify/alert'
import { clsxJoin } from 'ui/utils'

interface Header {
  id: string
  name: string
  value: string
}

interface PathConfig {
  _id: string
  path: string
  headers: Header[]
}

export default function HeadersConfigPage() {
  const [activeTab, setActiveTab] = useState('1')
  const [, forceUpdate] = useReducer((x) => x + 1, 0)

  const { control, ...methods } = useForm<{ pathConfigs: PathConfig[] }>({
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
            { id: 'h4', name: 'X-Content-Type-Options', value: 'nosniff' },
          ],
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'pathConfigs' })
  const pathConfigs = methods.getValues('pathConfigs')

  const addNewPathConfig = () => {
    const newId = String(Date.now())
    append({ _id: newId, path: '/new-path/*', headers: [] })
    setActiveTab(newId)
  }

  const removePathConfig = (index: number, id: string) => {
    remove(index)
    if (activeTab === id && fields.length > 1) setActiveTab(fields[0]._id)
  }

  const addHeader = (pathIndex: number) => {
    const currentPath = `pathConfigs.${pathIndex}.headers`
    // @ts-expect-error
    methods.setValue(currentPath, [...methods.getValues(currentPath), { id: `h${Date.now()}`, name: '', value: '' }])
    forceUpdate()
  }

  const removeHeader = (pathIndex: number, headerIndex: number) => {
    const currentHeaders = [...methods.getValues(`pathConfigs.${pathIndex}.headers`)]
    currentHeaders.splice(headerIndex, 1)
    methods.setValue(`pathConfigs.${pathIndex}.headers`, currentHeaders)
    forceUpdate()
  }

  const onSubmit = (data: { pathConfigs: PathConfig[] }) => {
    console.log('Saving configurations:', data.pathConfigs)
    // Here you would typically send the data to your backend
  }

  return (
    <div className="container mx-auto max-w-5xl py-8">
      <div className="mb-8">
        <h1 className="font-bold text-3xl tracking-tight">HTTP Headers Configuration</h1>
        <p className="text-muted-foreground mt-2">
          Configure custom HTTP headers for different paths in your application.
        </p>
      </div>

      <AlertDefault
        className="bg-blue-50 border-blue-200 mb-6"
        title="Tip"
        description="Use wildcards like /* to apply headers to all files within a directory. Headers are applied in the order they are defined."
      />

      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Path Configurations</h2>
          <Button type="submit" className="bg-green-600 hover:bg-green-700">
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>

        <div className="w-full">
          <div className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-muted-foreground text-sm font-medium">Available Paths</h3>
              <Button type="button" variant="outline" onClick={addNewPathConfig} size="sm">
                <Plus className="mr-1 h-4 w-4" /> Add Path
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {pathConfigs.map((config) => (
                <button
                  key={config._id}
                  type="button"
                  onClick={() => setActiveTab(config._id)}
                  className={clsxJoin(
                    'mb-2 flex items-center rounded-md border px-4 py-2 transition-colors',
                    'hover:bg-muted/50 focus:ring-primary/20 focus:outline-none focus:ring-2',
                    activeTab === config._id
                      ? 'border-primary bg-primary/5 text-primary font-medium'
                      : 'border-border text-muted-foreground'
                  )}>
                  <span>{config.path}</span>
                  <Badge variant="outline" className="ml-2 text-xs">
                    {config.headers.length}
                  </Badge>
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
                      onClick={() => removePathConfig(pathIndex, config.id)}
                      className="text-red-500 hover:bg-red-50 hover:text-red-700">
                      <Trash2 className="mr-1 h-4 w-4" /> Remove
                    </Button>
                  </div>
                  <CardDescription>Configure headers for a specific URL path pattern</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <label className="mb-2 block text-sm font-medium">Path Pattern</label>
                      <Input
                        {...methods.register(`pathConfigs.${pathIndex}.path`)}
                        placeholder="/example/*"
                        className="w-full"
                      />
                      <p className="text-muted-foreground mt-1 text-sm">Use /* for wildcard matching</p>
                    </div>

                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <label className="text-sm font-medium">Headers</label>
                        <Button type="button" variant="outline" size="sm" onClick={() => addHeader(pathIndex)}>
                          <Plus className="mr-1 h-3 w-3" /> Add Header
                        </Button>
                      </div>

                      {pathConfigs[pathIndex]?.headers.length === 0 ? (
                        <div className="bg-muted/30 rounded-md border border-dashed py-8 text-center">
                          <AlertCircle className="text-muted-foreground mx-auto mb-2 h-6 w-6" />
                          <p className="text-muted-foreground text-sm">No headers configured yet</p>
                          <Button type="button" variant="link" onClick={() => addHeader(pathIndex)} className="mt-2">
                            Add your first header
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {pathConfigs[pathIndex]?.headers.map((header, headerIndex) => (
                            <div key={header.id} className="bg-muted/30 flex items-center gap-3 rounded-md border p-3">
                              <div className="flex-1">
                                <Input
                                  {...methods.register(`pathConfigs.${pathIndex}.headers.${headerIndex}.name`)}
                                  placeholder="Header name"
                                  className="w-full"
                                />
                              </div>
                              <div className="flex-1">
                                <Input
                                  {...methods.register(`pathConfigs.${pathIndex}.headers.${headerIndex}.value`)}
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
                                <Trash2 className="h-4 w-4" />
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
      </form>
    </div>
  )
}
