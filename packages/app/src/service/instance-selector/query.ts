// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { get } from 'core/request'

// Mock data for instance types

export interface Instance {
  id: number
  type: string
  cpu: number
  memory: number
  price: number
}

// Simulate API calls with a delay
export async function fetchInstanceTypes(cloud: number, region: number, category: string): Promise<Instance[]> {
  return get<Instance[]>(`${apiUrl}/cloud/instances/${cloud}/${region}/${category}`)
}

export async function searchInstances(
  cloud: number,
  region: number,
  searchQuery: string | undefined
): Promise<Instance[] | null> {
  if (searchQuery == undefined || searchQuery == '' || searchQuery.length > 2) {
    return []
  }
  return get<Instance[] | null>(`${apiUrl}/cloud/s-instances/${cloud}/${region}/${searchQuery}`)
}
