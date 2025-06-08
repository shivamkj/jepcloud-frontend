// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariable } from 'app/env-vars/env-vars-form/schema'
import { wait } from 'core/utils'
import { EnvDetail, EnvListing } from './schema'

export const allEnvironmentKey = ['environment']

export function environmentKey(id: string) {
  return ['environment', id]
}

interface MockEnv extends EnvListing {
  isProd?: boolean
  variables?: EnvVariable[]
}

// Mock API functions - replace with real API calls in production
const mockEnvironments: MockEnv[] = [
  {
    id: '1',
    name: 'production',
    isProd: true,
    updatedAt: new Date().toISOString(),
    variables: [
      { key: 'API_URL', value: 'https://api.example.com', isSecret: false },
      { key: 'DB_PASSWORD', value: '288297939', isSecret: true },
      { key: 'LOG_LEVEL', value: 'info', isSecret: false },
    ],
  },
  {
    id: '2',
    name: 'staging',
    isProd: false,
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    variables: [
      { key: 'API_URL', value: 'https://staging.api.example.com', isSecret: false },
      { key: 'DB_PASSWORD', value: '288297939', isSecret: true },
      { key: 'LOG_LEVEL', value: 'debug', isSecret: false },
    ],
  },
]

export async function fetchEnvironments(): Promise<EnvListing[]> {
  await wait(800)
  return mockEnvironments as EnvListing[]
}

export async function fetchEnvironment(id: string): Promise<EnvListing | undefined> {
  await wait(800)
  const env = mockEnvironments.find((e) => e.id === id)
  if (!env) throw new Error('Environment not found')
  return env as EnvListing
}

export async function createEnvironment(data: EnvDetail): Promise<MockEnv> {
  await wait(800)
  const newEnv: MockEnv = {
    ...data,
    id: Date.now().toString(),
    updatedAt: new Date().toISOString(),
  }
  mockEnvironments.push(newEnv)
  return newEnv
}

export async function updateEnvironment(id: string, data: EnvDetail): Promise<MockEnv> {
  await wait(800)
  const index = mockEnvironments.findIndex((e) => e.id === id)
  if (index === -1) throw new Error('Environment not found')

  const updatedEnv: MockEnv = {
    ...data,
    id,
    updatedAt: new Date().toISOString(),
  }

  mockEnvironments[index] = updatedEnv
  return updatedEnv
}
