// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Cloud, Cpu, Server } from 'icons/lucide-react'
import { useState } from 'react'
import { InstanceSelectorBase } from './selector'

export const instanceCategories = [
  {
    id: 'shared',
    name: 'Shared',
    icon: <Cloud className="size-5" />,
    description: 'Shared resources, cost-effective',
  },
  {
    id: 'dedicated',
    name: 'Dedicated',
    icon: <Server className="size-5" />,
    description: 'Dedicated resources, better performance',
  },
  {
    id: 'memory',
    name: 'Memory',
    icon: <Server className="size-5" />,
    description: 'High memory allocation',
  },
  { id: 'compute', name: 'Compute', icon: <Cpu className="size-5" />, description: 'High CPU performance' },
]

export function InstanceSelector() {
  const [instanceType, setInstanceType] = useState('')

  return (
    <InstanceSelectorBase
      provider="aws"
      instanceType={instanceType}
      setInstanceType={(v) => {
        console.log('instance_type', v)
        setInstanceType(v)
      }}
    />
  )
}
