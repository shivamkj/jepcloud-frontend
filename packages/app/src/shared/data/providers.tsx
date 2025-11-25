// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Aws } from 'fe/icons/custom/brands/aws'
import { DigitalOcean } from 'fe/icons/custom/brands/digital-ocean'
import { GoogleCloud } from 'fe/icons/custom/brands/google-cloud'

export const enum Cloud {
  aws = 1,
  gcp = 2,
  azure = 3,
  do = 4
}

export interface CloudRegion {
  id: string
  name: string
  country?: string
}

export const platforms = [
  {
    label: 'AWS',
    value: Cloud.aws,
    icon: <Aws className="size-5" />
  },
  {
    label: 'Digital Ocean',
    value: Cloud.do,
    icon: <DigitalOcean className="size-5" />
  },
  {
    label: 'Google Cloud',
    value: Cloud.gcp,
    icon: <GoogleCloud className="size-5" />
  }
]

export const enum DnsProvider {
  route53 = 1,
  cf = 2
}

export const dnsProviders = [
  {
    label: 'AWS Route 53',
    value: DnsProvider.route53
  },
  {
    label: 'Cloudflare',
    value: DnsProvider.cf
  }
]
