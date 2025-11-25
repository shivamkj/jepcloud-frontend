// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { confirmDelete } from 'fe/core/components/confirm-delete'
import { useParams } from 'fe/core/routing'
import { Pencil } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { Card, CardContent, CardHeader, CardTitle } from 'fe/ui/basic/card'
import { Switch } from 'fe/ui/inputs/switch'
import { useState } from 'react'
import { Instance } from './instance-selector'
import { InstanceTypeCard } from './instance-selector/instance-type-card'
import { deleteApplication } from './utils/query'

const selectedInstance: Instance = {
  id: 102,
  type: 'Shared XS',
  cpu: 1,
  memory: 1,
  price: 0.0025
}

export default function Settings() {
  return (
    <div className="space-y-4">
      <EditInstanceSize />
      <EditAutoScaling />
      <Delete />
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
          {/* <InstanceSelector /> */}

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

export function Delete() {
  const { id } = useParams<{ id: string }>()
  return (
    <Card>
      <CardHeader title="Danger Zone" />
      <CardContent>
        <p className="mb-3 text-gray-900">This is permanent. Once you delete your project, it can't be recovered</p>
        <Button
          className="bg-red-600 hover:bg-red-700"
          onClick={() => confirmDelete(() => deleteApplication(id), 'Application')}>
          Delete Application
        </Button>
      </CardContent>
    </Card>
  )
}
