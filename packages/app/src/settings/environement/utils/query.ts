// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { get, post, put } from 'core/request'
import { EnvDetail, EnvListing } from './schema'

export const allEnvironmentKey = ['environment']

export function environmentKey(id: number) {
  return ['environment', id]
}

export async function fetchEnvironments() {
  return get<EnvListing[]>(`${apiUrl}/env`)
}

export async function fetchEnvironment(id: number) {
  return get<EnvListing>(`${apiUrl}/env/${id}`)
}

export async function createEnvironment(data: EnvDetail): Promise<number> {
  const id = await post<number>(`${apiUrl}/env`, data)
  return id
}

export async function updateEnvironment(id: number, data: EnvDetail) {
  await put(`${apiUrl}/env`, { id, ...data })
}
