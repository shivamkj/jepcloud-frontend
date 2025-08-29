// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { QueryKey } from 'core/react-query'
import { get } from 'core/request'
import { apiUrl } from '../helpers'

export interface CloudRegion {
  id: string
  name: string
  country?: string
}

export async function getRegions({ queryKey }: { queryKey: QueryKey }) {
  return await get<CloudRegion[]>(`${apiUrl}/cloud/region/${queryKey[2] as number}`)
}
