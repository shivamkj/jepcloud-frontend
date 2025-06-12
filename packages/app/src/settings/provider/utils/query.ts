// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'

export const allProviderKey = ['provider']

export function provider(id: string) {
  return ['provider', id]
}

export const enum ProviderType {
  cloud = 1,
  observability = 2,
}

export interface Provider {
  id: number
  name: string
  type: ProviderType
  cred: any
}

export interface ProviderList {
  id: number
  name: string
  type: ProviderType
}

export const providerTypeName: Record<number, string> = {
  1: 'Cloud',
  2: 'Observability',
}

// Mock API functions - replace with real API calls in production
const mockProviders: Provider[] = [
  { id: 0, name: 'AWS Prod Account', type: ProviderType.cloud, cred: { apiKey: 'j39m3' } },
  { id: 1, name: 'AWS Dev Account', type: ProviderType.cloud, cred: { apiKey: '94dj3' } },
]

export async function fetchAllProvider(): Promise<ProviderList[]> {
  await wait(800)
  return mockProviders as ProviderList[]
}

export async function fetchProvider(id: number): Promise<Provider | undefined> {
  await wait(800)
  const provider = mockProviders.find((e) => e.id === id)
  if (!provider) throw new Error('Environment not found')
  return provider
}

export async function createProvider(data: Provider): Promise<ProviderList> {
  await wait(800)
  const newProvider: Provider = { ...data, id: Date.now() }
  mockProviders.push(newProvider)
  return newProvider
}

export async function updateProvider(id: number, data: Provider): Promise<ProviderList> {
  await wait(800)
  const index = mockProviders.findIndex((e) => e.id === id)
  if (index === -1) throw new Error('Environment not found')

  const updatedEnv: Provider = { ...data, id }

  mockProviders[index] = updatedEnv
  return updatedEnv
}
