// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/shared/helpers'
import { get } from 'core/request'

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

export function getProjectApi() {
  return get<ProjectDetails>(`${apiUrl}/project/one`)
}
