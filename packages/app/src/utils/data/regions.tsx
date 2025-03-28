// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Cloud } from './cloud-providers'
import { countryFlags } from './icon-mappings'

interface CloudRegion {
  value: string
  label: string
  countryCode: string
}

interface CloudRegionWithIcon extends CloudRegion {
  icon: React.ReactElement
}

export function getRegions(_: Cloud): CloudRegion[] {
  return [
    { value: '1', label: 'New York', countryCode: 'US' },
    { value: '2', label: 'San Francisco', countryCode: 'US' },
    { value: '3', label: 'Amsterdam', countryCode: 'NL' },
    { value: '4', label: 'Singapore', countryCode: 'SG' },
    { value: '5', label: 'London', countryCode: 'GB' },
    { value: '6', label: 'Frankfurt', countryCode: 'DE' },
    { value: '7', label: 'Toronto', countryCode: 'CA' },
    { value: '8', label: 'Bangalore', countryCode: 'IN' },
    { value: '9', label: 'Sydney', countryCode: 'AU' },
  ]
}

export function getRegionsWithIcons(cloud: Cloud, className = 'mr-2 h-5 w-7 rounded-sm'): CloudRegionWithIcon[] {
  const allRegions = getRegions(cloud)
  const total = allRegions.length

  const regionWithIcons = new Array<CloudRegionWithIcon>(total)

  for (let index = 0; index < total; index++) {
    const region = allRegions[index]
    const Flag = countryFlags[region.countryCode]
    regionWithIcons[index] = { ...region, icon: <Flag className={className} /> }
  }

  return regionWithIcons
}
