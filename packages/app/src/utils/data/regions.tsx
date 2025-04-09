// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { get } from 'core/request'
import { apiUrl } from '../constants'
import { Cloud } from './cloud-providers'
import { countryFlags } from './icon-mappings'

interface CloudRegion {
  id: string
  name: string
  country: string
}

interface CloudRegionWithIcon {
  value: string
  label: string
  icon: React.ReactElement
}

export async function getRegionsWithIcons(
  cloud: Cloud,
  className = 'mr-2 h-5 w-7 rounded-sm'
): Promise<CloudRegionWithIcon[]> {
  const allRegions = await get<CloudRegion[]>(`${apiUrl}/cloud/${cloud}/region`)
  const total = allRegions.length

  const regionWithIcons = new Array<CloudRegionWithIcon>(total)

  for (let index = 0; index < total; index++) {
    const region = allRegions[index]
    const Flag = countryFlags[region.country]
    regionWithIcons[index] = { value: region.id, label: region.name, icon: <Flag className={className} /> }
  }

  return regionWithIcons
}
