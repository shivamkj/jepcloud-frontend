// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Form, useForm } from 'core/form'
import { Check, CreditCard } from 'icons/lucide-react'
import { useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { BasicSettingsCard } from './basic-settings-card'
import { dbFormSchema, DBFormValues, engineOptions, estimatedCosts, instanceOptions, regionOptions } from './constants'
import { HighAvailabilityCard } from './high-availability-card'
import { MaintenanceSettingsCard } from './maintenance-settings-card'
import { NetworkSecurityCard } from './network-security-card'
import { ResourcesConfigurationCard } from './resources-configuration-card'

interface DatabaseProvisioningFormProps {
  initialData?: DBFormValues
  readOnly?: boolean
  onSubmit?: (data: DBFormValues) => void
}

export function DatabaseProvisioningForm({ initialData, readOnly = false, onSubmit }: DatabaseProvisioningFormProps) {
  const [newIpAddress, setNewIpAddress] = useState('')
  const [newTag, setNewTag] = useState({ key: '', value: '' })

  const defaultValues: DBFormValues = initialData ?? {
    name: '',
    engine: 'postgresql',
    version: '14',
    provider: 'aws',
    region: 'us-east-1',
    instanceCategory: 'Shared CPU',
    instanceType: 'db.t3.micro',
    storage: 20,
    iops: 3000,
    highAvailability: false,
    haType: 'none',
    haNodes: 0,
    readReplicas: 0,
    automaticFailover: false,
    backupWindow: '00:00-01:00',
    maintenanceWindow: '02:00-03:00',
    ipAllowlist: [],
    tags: [],
  }

  const formMethods = useForm<DBFormValues>({
    defaultValues,
  })

  const { watch } = formMethods

  const selectedProvider = watch('provider')
  const selectedInstanceType = watch('instanceType')
  const haType = watch('haType')

  function handleFormSubmit(data: DBFormValues) {
    if (onSubmit) onSubmit(data)
  }

  // Calculate estimated cost
  // @ts-expect-error
  const baseCost = estimatedCosts[selectedProvider]?.[selectedInstanceType] ?? 0
  const haMultiplier = haType === 'none' ? 1 : haType === 'same-region' ? 1.5 : 2
  const replicaCost = baseCost * 0.7 * watch('readReplicas')
  const totalEstimatedCost = Math.round(baseCost * haMultiplier + replicaCost)

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Form handleSubmit={handleFormSubmit} hooks={formMethods} schema={dbFormSchema}>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-medium">{readOnly ? 'Database Details' : 'Provision New Database'}</h1>
            {!readOnly && (
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="border-primary-200 bg-primary-50 text-primary-700">
                  <CreditCard className="mr-1 size-4" />
                  Estimated: ${totalEstimatedCost}/month
                </Badge>
              </div>
            )}
          </div>

          <BasicSettingsCard
            formMethods={formMethods}
            readOnly={readOnly}
            engineOptions={engineOptions}
            regionOptions={regionOptions}
          />

          <ResourcesConfigurationCard
            formMethods={formMethods}
            readOnly={readOnly}
            instanceOptions={instanceOptions}
            estimatedCosts={estimatedCosts}
          />

          <HighAvailabilityCard
            formMethods={formMethods}
            readOnly={readOnly}
            regionOptions={regionOptions}
            estimatedCosts={estimatedCosts}
          />

          <NetworkSecurityCard
            formMethods={formMethods}
            readOnly={readOnly}
            newIpAddress={newIpAddress}
            setNewIpAddress={setNewIpAddress}
            newTag={newTag}
            setNewTag={setNewTag}
          />

          <MaintenanceSettingsCard formMethods={formMethods} readOnly={readOnly} />

          {!readOnly && (
            <div className="flex justify-end space-x-4 px-0">
              <Button variant="outline" type="button">
                Cancel
              </Button>
              <Button type="submit">
                <Check className="mr-2 size-4" /> Provision Database
              </Button>
            </div>
          )}
        </div>
      </Form>
    </div>
  )
}
