// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { InferType, s } from 'core/form'

export const registryDetails = s.object({
  name: s.string(),
  type: s.string(),
  url: s.string(),
  isPrivate: s.boolean().optional(),
  userName: s.string().optional(),
  token: s.string().optional(),
})

export type RegistryDetails = InferType<typeof registryDetails>

export interface RegistryListing {
  id: string
  name: string
  type: string
  isPrivate: boolean
}

export const registryTypes = [
  { value: 'docker-hub', label: 'Docker Hub', url: 'https://index.docker.io/v1/' },
  { value: 'gcr', label: 'Github Container Registry', url: 'https://gcr.io' },
  {
    value: 'ecr',
    label: 'AWS ECR (Elastic Container Registry)',
    url: 'https://{account-id}.dkr.ecr.{region}.amazonaws.com',
  },
  { value: 'acr', label: 'Azure Container Registry', url: 'https://{registry-name}.azurecr.io' },
  { value: 'harbor', label: 'Harbor', url: 'https://{harbor-host}/v2' },
  { value: 'custom', label: 'Custom', url: '' },
]
