// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseFormReturn } from 'core/form'
import { SectionCard } from 'ui/core/card'
import { registerFunc, UseFormWatch } from 'ui/form'
import { Input } from 'ui/inputs/input'
import { Select } from 'ui/inputs/select'
import { dbFormSchema, DBFormValues } from './constants'

interface BasicSettingsCardProps {
  formMethods: UseFormReturn<DBFormValues>
  readOnly: boolean
  engineOptions: Record<string, string[]>
  regionOptions: Record<string, string[]>
}

export function BasicSettingsCard({ formMethods, readOnly, engineOptions }: BasicSettingsCardProps) {
  const { watch } = formMethods
  const register = registerFunc(formMethods.register, dbFormSchema)

  return (
    <SectionCard title="Basic Settings" description="Configure the basic settings for your database instance">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input className="" label="Database Name" placeholder="my-database" {...register('name')} />

        <Select<DBFormValues>
          name="provider"
          label="Cloud Provider"
          placeholder="Select provider"
          disabled={readOnly}
          options={[
            { value: 'aws', label: 'AWS RDS' },
            { value: 'gcp', label: 'Google Cloud SQL' },
            { value: 'azure', label: 'Azure Database' },
            { value: 'digitalocean', label: 'DigitalOcean' },
            { value: 'neon', label: 'Neon' },
          ]}
        />

        <SelectsDB readOnly={readOnly} watch={watch} />

        <SelectsDBEngine readOnly={readOnly} watch={watch} engineOptions={engineOptions} />
      </div>
    </SectionCard>
  )
}

interface SelectsDBProps {
  readOnly: boolean
  watch: UseFormWatch<DBFormValues>
}

function SelectsDB({ readOnly, watch }: SelectsDBProps) {
  const provider = watch('provider')
  return (
    <Select<DBFormValues>
      name="engine"
      label="Database Engine"
      placeholder="Select engine"
      disabled={readOnly}
      deps={[provider]}
      options={[
        { value: 'postgresql', label: 'PostgreSQL' },
        { value: 'mysql', label: 'MySQL' },
      ]}
    />
  )
}

interface SelectsDBEngineProps extends SelectsDBProps {
  engineOptions: Record<string, string[]>
}

function SelectsDBEngine({ readOnly, watch, engineOptions }: SelectsDBEngineProps) {
  const engine = watch('engine')
  return (
    <Select<DBFormValues>
      name="version"
      label="Engine Version"
      placeholder="Select version"
      disabled={readOnly}
      deps={[engine]}
      options={engineOptions[engine].map((version) => ({
        value: version,
        label: `${engine == 'postgresql' ? 'PostgreSQL' : 'MySQL'} ${version}`,
      }))}
    />
  )
}
