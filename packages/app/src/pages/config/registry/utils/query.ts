// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'
import { RegistryDetails, RegistryListing } from './schema'

export const allRegistryKey = ['registry']

export function registryKey(id: string) {
  return ['registry', id]
}

interface MockRegistry extends RegistryDetails {
  id: string
}

// Mock API functions - replace with real API calls in production
const mockRegistries: MockRegistry[] = [
  {
    id: '1',
    name: 'CI',
    private: true,
    type: 'aws',
    url: 'https://index.docker.io/v1/',
    token: 'TOKEN',
    userName: 'USERNAME',
  },
  {
    id: '2',
    name: 'Docker Public',
    private: false,
    type: 'docker',
    url: 'https://index.docker.io/v1/',
  },
]

export async function fetchRegistries(): Promise<RegistryListing[]> {
  await wait(800)
  return mockRegistries as RegistryListing[]
}

export async function fetchRegistry(id: string): Promise<RegistryDetails | undefined> {
  await wait(800)
  const env = mockRegistries.find((e) => e.id === id)
  if (!env) throw new Error('Environment not found')
  return env
}

export async function createRegistry(data: RegistryDetails): Promise<RegistryDetails> {
  await wait(800)
  const newEnv: MockRegistry = { ...data, id: Date.now().toString() }
  mockRegistries.push(newEnv)
  return newEnv
}

export async function updateRegistry(id: string, data: RegistryDetails): Promise<RegistryDetails> {
  await wait(800)
  const index = mockRegistries.findIndex((e) => e.id === id)
  if (index === -1) throw new Error('Environment not found')

  const updatedEnv: MockRegistry = { ...data, id }

  mockRegistries[index] = updatedEnv
  return updatedEnv
}
