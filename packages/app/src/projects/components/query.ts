// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { routes } from 'app/shared/route-paths'
import { get } from 'core/request'
import { navigate } from 'core/routing'
import { InternalError } from 'core/utils'

export const allProjectsKey = ['project']

export function projectKey(id: number) {
  return ['project', id.toString()]
}

export interface ProjectDetails {
  name: string
  cloud: number
  region: number
  status: number
}

export async function getProject() {
  try {
    // don't return get() response directly, as catch block won't be called and error handling will not work
    const response = await get<ProjectDetails>(`${apiUrl}/project/one`)
    return response
  } catch (error) {
    if (error instanceof InternalError && error.status == 404) {
      navigate(routes.listProjects)
      return null
    }
    throw error
  }
}
