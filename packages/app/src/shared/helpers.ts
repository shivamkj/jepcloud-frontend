// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { ProjectDetails } from 'app/projects/components/query'
import { queryClient } from 'core/react-query'
import { getProjectId } from 'core/routing/custom-utils'
import { queryKeys } from './query-keys'

// Constants
export const apiUrl = import.meta.env.PUBLIC_API_URL as string
export const oAuthSyncEvent = 'oAuth'

export function getSecureRandom(length: number) {
  const array = new Uint8Array(length)
  crypto.getRandomValues(array)

  // Convert to a string using base64 and remove non-alphanumeric characters
  return btoa(String.fromCharCode.apply(null, array as any))
    .substring(0, length)
    .replace(/\+|\/|=/g, '')
}

// Project details would be always available if we are inside any project page
// It is fetched before rendering the page
export function getProjectDetails() {
  const projectId = getProjectId()
  return queryClient.getQueryData<ProjectDetails>(queryKeys.project.detail(projectId).queryKey)!
}
