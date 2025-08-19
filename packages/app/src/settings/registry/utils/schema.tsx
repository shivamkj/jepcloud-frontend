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

export interface RegistryListing {
  id: number
  name: string
  provider: number
  private: boolean
}

export const registryProviders = {
  docker: 1,
  ghcr: 2,
  ecr: 3,
  acr: 4,
  harbor: 5,
  custom: 6
}

export const registryNames = {
  [registryProviders.docker]: 'Docker Hub',
  [registryProviders.ghcr]: 'Github Container Registry',
  [registryProviders.ecr]: 'AWS ECR (Elastic Container Registry)',
  [registryProviders.acr]: 'Azure Container Registry',
  [registryProviders.harbor]: 'Harbor',
  [registryProviders.custom]: 'Custom'
} as Record<number, string>

export const registryOptions = [
  { value: registryProviders.docker, label: registryNames[1] },
  { value: registryProviders.ghcr, label: registryNames[2] },
  { value: registryProviders.ecr, label: registryNames[3] },
  { value: registryProviders.acr, label: registryNames[4] },
  { value: registryProviders.harbor, label: registryNames[5] },
  { value: registryProviders.custom, label: registryNames[6] }
]
