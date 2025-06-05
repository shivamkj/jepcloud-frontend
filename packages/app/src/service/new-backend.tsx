// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/env-vars/env-vars'
import { envInput, EnvInput } from 'app/env-vars/env-vars/schema'
import { AsyncSelect } from 'core/components/async-select'
import { Form, getFormContext, InferType, registerFunc, s, SubmitButton, useForm } from 'core/form'
import { wait } from 'core/utils'
import { SectionCard } from 'ui/basic/card'
import { useController, UseFormReturn, useWatch } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { RadioCheckBox, RadioGroup } from 'ui/inputs/radio'
import { InstanceSelectorBase } from './instance-selector/selector'

const appDetail = s.object({
  id: s.string(),
  name: s.string(),
  cloud: s.object({
    label: s.string(),
    value: s.string(),
  }),
  instance: s.string(),
  ...envInput.shape,
})

type AppDetail = InferType<typeof appDetail>

export default function NewBackendPage() {
  const formHooks = useForm<AppDetail>()
  const register = registerFunc(formHooks.register, appDetail)

  function handleSubmit(data: AppDetail) {
    console.log('submitted', data)
  }

  return (
    <Form hooks={formHooks} handleSubmit={handleSubmit} schema={appDetail}>
      <SectionCard title="Basic Details" bodyClass="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label="ID" {...register('id')} />
          <Input label="Name" {...register('name')} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <AsyncSelect<AppDetail>
            name="cloud"
            label="Cloud"
            queryKey={['cloudProvider']}
            queryFn={async () => {
              await wait(800)
              return [
                { label: 'AWS', value: 'aws' },
                { label: 'Google Cloud', value: 'gcp' },
                { label: 'Microsoft Azure', value: 'azure' },
              ]
            }}
          />
        </div>
      </SectionCard>

      <InstanceSelector />

      <SectionCard title="Env Variable">
        <EnvVariableInput formHook={formHooks as unknown as UseFormReturn<EnvInput>} isEditing={false} isNew={true} />
      </SectionCard>

      <SectionCard title="Networking">
        <div className="w-1/2">
          <Label className="mb-1.5 block">Visibility:</Label>
          <RadioGroup className="flex flex-row gap-2">
            <RadioCheckBox value="option1" className="w-1/2" name="example" label="Public" />
            <RadioCheckBox value="option2" className="w-1/2" name="example" label="Private" />
          </RadioGroup>
        </div>
      </SectionCard>

      <SubmitButton>Submit</SubmitButton>
    </Form>
  )
}

function InstanceSelector() {
  const ctx = getFormContext<AppDetail>()
  const cloud = useWatch({ control: ctx.formHook.control, name: 'cloud.value' })

  const {
    field: { onChange, value },
  } = useController({
    name: 'instance',
    control: ctx.formHook.control,
    rules: ctx.schema.shape.instance,
  })

  if ((cloud as string | undefined) == null) return null
  return (
    <SectionCard title="Instance Size">
      <InstanceSelectorBase provider={cloud} instanceType={value} setInstanceType={(v) => onChange(v)} />
    </SectionCard>
  )
}
