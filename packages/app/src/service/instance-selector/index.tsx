// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Cloud, Cpu, Server } from 'fe/icons/lucide-react'

export interface Instance {
  id: number
  type: string
  cpu: number
  memory: number
  price: number
}

export const instanceCategories = [
  {
    id: '1',
    name: 'Shared',
    icon: <Cloud className="size-5" />,
    description: 'Shared resources, cost-effective'
  },
  {
    id: '2',
    name: 'Dedicated',
    icon: <Server className="size-5" />,
    description: 'Dedicated resources, better performance'
  },
  {
    id: '3',
    name: 'Memory',
    icon: <Server className="size-5" />,
    description: 'High memory allocation'
  },
  { id: '4', name: 'Compute', icon: <Cpu className="size-5" />, description: 'High CPU performance' }
]
