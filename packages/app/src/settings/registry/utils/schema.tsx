// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InferType, s } from 'core/form'

export const registryDetails = s.object({
  name: s.string(),
  provider: s.number(),
  url: s.string(),
  private: s.boolean().optional(),
  tokenId: s.string(),
  secret: s.string()
})

export type RegistryDetails = InferType<typeof registryDetails>

export const allRegistryKey = ['registry']

export function registryKey(id: number) {
  return ['registry', id]
}

export interface RegistryListing {
  id: number
  name: string
  provider: number
  private: boolean
}

export const registryProviders = {
  1: 'Docker Hub',
  2: 'Github Container Registry',
  3: 'AWS ECR (Elastic Container Registry)',
  4: 'Azure Container Registry',
  5: 'Harbor',
  6: 'Custom'
} as Record<number, string>

export const registryTypes = [
  { value: 1, label: registryProviders[1], url: 'https://index.docker.io/v1/' },
  { value: 2, label: registryProviders[2], url: 'https://gcr.io' },
  {
    value: 3,
    label: registryProviders[3],
    url: 'https://{account-id}.dkr.ecr.{region}.amazonaws.com'
  },
  { value: 4, label: registryProviders[4], url: 'https://{registry-name}.azurecr.io' },
  { value: 5, label: registryProviders[5], url: 'https://{harbor-host}/v2' },
  { value: 6, label: registryProviders[6], url: '' }
]
