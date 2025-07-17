// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { get } from 'core/request'
import { SelectOption } from 'ui/inputs/select'
import { Cloud } from './providers'

interface CloudRegion {
  id: string
  name: string
  country?: string
}

export async function getRegions(apiUrl: string, cloud: Cloud): Promise<SelectOption[]> {
  const allRegions = await get<CloudRegion[]>(`${apiUrl}/cloud/${cloud}/region`)
  const total = allRegions.length

  const options = new Array<SelectOption>(total)
  for (let index = 0; index < total; index++) {
    const region = allRegions[index]
    options[index] = { value: region.id, label: region.name }
  }
  return options
}
