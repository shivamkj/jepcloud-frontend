// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

/* eslint-disable @typescript-eslint/restrict-template-expressions */

import { Project, ProjectDetails } from 'app/projects/components/utils'
import { EnvListing } from 'app/settings/environement/utils/schema'
import { mockUsers } from 'app/settings/teams/utils/mock-data'
import { User } from 'app/settings/teams/utils/query'
import { QueryFunctionContext } from 'core/react-query'
import { get } from 'core/request'
import { navigate } from 'core/routing'
import { InternalError, wait } from 'core/utils'
import { apiUrl } from './helpers'
import { routes } from './route-paths'

// ******* Environments *******
export function getEnvList({ queryKey }: QueryFunctionContext) {
  return get<EnvListing[]>(`${apiUrl}/p/${queryKey[0]}/env`)
}
export function getEnvDetails({ queryKey }: QueryFunctionContext) {
  return get<EnvListing>(`${apiUrl}/p/${queryKey[0]}/env/${queryKey[1]}`)
}

// ******* Users *******
export async function getUsersList(_: QueryFunctionContext): Promise<User[]> {
  await wait(500)
  return [...mockUsers]
}

// ******* Projects *******
export function getAllProjects(_: QueryFunctionContext) {
  return get<Project[]>(`${apiUrl}/m/project`)
}

export async function getProject() {
  try {
    // don't return get() response directly, as catch block won't be called and error handling will not work
    const response = await get<ProjectDetails>(`${apiUrl}/project/one`)
    return response
  } catch (error) {
    // If project is not found, navigate user to all projects list page
    if (error instanceof InternalError && error.status == 404) return navigate(routes.listProjects)
    throw error
  }
}
