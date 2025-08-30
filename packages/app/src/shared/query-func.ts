// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

/* eslint-disable @typescript-eslint/restrict-template-expressions */
import { EnvListing } from 'app/settings/environement/utils/schema'
import { mockUsers } from 'app/settings/teams/utils/mock-data'
import { User } from 'app/settings/teams/utils/query'
import { QueryFunctionContext } from 'core/react-query'
import { get } from 'core/request'
import { wait } from 'core/utils'
import { apiUrl } from './helpers'

// ******* Environments *******
export function getEnvList({ queryKey }: QueryFunctionContext) {
  return get<EnvListing[]>(`${apiUrl}/p/${queryKey[0]}/env`)
}
export function getEnvDetails({ queryKey }: QueryFunctionContext) {
  return get<EnvListing>(`${apiUrl}/p/${queryKey[0]}/env/${queryKey[1]}`)
}

// ******* Users *******
export async function getUsersList(): Promise<User[]> {
  await wait(500)
  return [...mockUsers]
}
