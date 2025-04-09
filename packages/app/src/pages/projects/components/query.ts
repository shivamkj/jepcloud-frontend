// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/utils/constants'
import { useQuery } from 'core/react-query'
import { get } from 'core/request'
import { Project } from './utils'

interface ProjectDetails extends Project {
  endpoint: string
  cloud: number
}

export const allProjectsKey = ['project']

export function projectKey(id: number) {
  return ['project', id.toString()]
}

export function getProject(projectId: number) {
  return useQuery<ProjectDetails>({
    queryKey: projectKey(projectId),
    queryFn: () => get<ProjectDetails>(`${apiUrl}/project/${projectId}`),
    staleTime: 0,
    refetchOnWindowFocus: false,
  })
}
