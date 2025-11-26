// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { registryProviders } from 'app/shared/enums'
import { routes } from 'app/shared/route-paths'
import { useForm } from 'core/form'
import { Form, SubmitButton } from 'core/form/components'
import { navigate } from 'core/routing'
import { toast } from 'core/toast-manager'
import { Save } from 'icons/lucide-react'
import { RrPencil } from 'icons/rr/fi-rr-pencil'
import { useEffect, useState } from 'react'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from 'ui/basic/card'
import { UseFormReturn, useWatch } from 'ui/form'
import { DependentField } from 'ui/inputs/dependent-field'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { SecretInput } from 'ui/inputs/secret-input'
import { Select } from 'ui/inputs/select'
import { Switch } from 'ui/inputs/switch'
import { RegistryDetails, registryDetails, registryOptions } from './schema'

interface Props {
  registry?: RegistryDetails
  isNew?: boolean
  onSubmit: (data: RegistryDetails) => Promise<void>
}

export function RegistryForm({ registry, isNew = false, onSubmit }: Props) {
  const [isEditing, setIsEditing] = useState(isNew)
  const readOnly = !isEditing && !isNew

  const formCtx = useForm<RegistryDetails>(registryDetails, { defaultValues: registry })
  const { register, ...formHook } = formCtx.hooks

  async function handleSubmit(data: RegistryDetails) {
    await onSubmit(data)
    if (isNew) {
      navigate(routes.registryList)
      toast.success('Registry added successfully')
    } else {
      setIsEditing(false)
      toast.success('Registry updated successfully')
    }
  }

  function handleCancel() {
    if (isNew) navigate(routes.registryList)
    else setIsEditing(false)
    formHook.reset()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Registry Details</CardTitle>
      </CardHeader>

      <CardContent>
        <Form handleSubmit={handleSubmit} ctx={formCtx} className="space-y-6">
          <Input label="Registry Name" readOnly={readOnly} {...register('name')} />

          <Select<RegistryDetails>
            name="provider"
            label="Registry Type"
            readOnly={readOnly}
            options={registryOptions}
          />

          <Input label="Registry URL" readOnly={readOnly} {...register('url')} />
          <AutoFillRegistryUrl formHook={formCtx.hooks} />

          <div className="flex items-center gap-2">
            <Label htmlFor="isPrivate">Private Registry</Label>
            <Switch readOnly={readOnly} {...register('private')} />
          </div>

          <DependentField<RegistryDetails>
            fieldNames={['tokenId', 'secret']}
            watch={[['private'], (isPrivate) => isPrivate == true]}
            render={() => (
              <>
                <Input label="Username" readOnly={readOnly} {...register('tokenId')} />
                <SecretInput label="Password / Access Token" readOnly={readOnly} {...register('secret')} />
              </>
            )}
          />

          <CardFooter className="justify-end border-t pt-6">
            {!isNew && !isEditing && (
              <Button type="button" onClick={() => setIsEditing(true)} variant="outline">
                <RrPencil className="mr-2 size-4" />
                Edit Registry
              </Button>
            )}

            {(isNew || isEditing) && (
              <div className="flex w-full justify-end gap-2">
                <Button type="button" onClick={handleCancel} variant="outline" title="Cancel" />
                <SubmitButton>
                  <Save className="mr-2 size-4" />
                  {isNew ? 'Create' : 'Save'}
                </SubmitButton>
              </div>
            )}
          </CardFooter>
        </Form>
      </CardContent>
    </Card>
  )
}

function AutoFillRegistryUrl({ formHook }: { formHook: UseFormReturn<RegistryDetails> }) {
  const provider = useWatch({ control: formHook.control, name: 'provider' })

  useEffect(() => {
    // Update default value of URL, when provider changes
    if (formHook.getValues('url') == '') {
      formHook.setValue('url', getRepoUrl(provider))
    }
  }, [provider, formHook])

  return null
}

function getRepoUrl(provider: number): string {
  switch (provider) {
    case registryProviders.docker:
      return 'https://index.docker.io/v1/'
    case registryProviders.ghcr:
      return 'https://ghcr.io'
    case registryProviders.ecr:
      return 'https://{account-id}.dkr.ecr.{region}.amazonaws.com'
    case registryProviders.acr:
      return 'https://{registry-name}.azurecr.io'
    case registryProviders.harbor:
      return 'https://{harbor-host}/v2'
    default:
      return ''
  }
}
