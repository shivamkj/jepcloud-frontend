// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Pencil } from 'icons/lucide-react'
import { useState } from 'react'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardHeader, CardTitle } from 'ui/basic/card'
import { Switch } from 'ui/inputs/switch'
import { InstanceSelector } from './instance-selector'
import { InstanceTypeCard } from './instance-selector/instance-type-card'

const selectedInstance = {
  id: 'shared-1',
  name: 'Shared XS',
  specs: { cpu: '1 vCPU', memory: '1 GB', storage: '20 GB SSD' },
  price: { hourly: 0.0025, monthly: 1.8 },
  provider: 'Multi-cloud',
}

export default function Settings() {
  return (
    <div className="space-y-4">
      <EditInstanceSize />
      <EditAutoScaling />
    </div>
  )
}

export function EditInstanceSize() {
  const [edit, setEdit] = useState(false)
  return (
    <Card>
      {!edit && (
        <div className="grid grid-cols-2 p-6">
          <div>
            <CardTitle className="mb-4">Instance Size</CardTitle>
            <Button size="sm" onClick={(_) => setEdit(!edit)}>
              <Pencil className="mr-2 size-4" />
              Edit
            </Button>
          </div>

          <InstanceTypeCard instance={selectedInstance} isSelected={false} />
        </div>
      )}

      {edit && (
        <div className="p-6">
          <InstanceSelector />

          <div className="mt-4 space-x-2 text-right">
            <Button onClick={(_) => setEdit(false)}>Cancel</Button>

            <Button onClick={(_) => setEdit(false)}>Save</Button>
          </div>
        </div>
      )}
    </Card>
  )
}

export function EditAutoScaling() {
  return (
    <Card>
      <CardHeader title="Auto Scaling" />
      <CardContent>
        <Switch />
      </CardContent>
    </Card>
  )
}
