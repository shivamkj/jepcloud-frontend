// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { create } from 'fe/core/lib'
import { queryClient, UseMutationOptions, UseQueryOptions } from 'fe/core/react-query'
import { deletes, get } from 'fe/core/request'
import { withRetry } from 'fe/core/retry'
import { getProjectId } from 'fe/core/routing'
import { authUrl } from './utils/helpers'

export interface UserDetails {
  id: number
  firstName: string
  lastName: string | undefined
  email: string
  onboarding: number | undefined
}

interface AuthState {
  loggedIn: boolean
}

// Actual time would be 1 hour, 5 minute buffer to avoid invalid token
export const sessionTime = 55 * 60 * 1000 // 55 minutes (in ms)

const loginKey = '_z-a'

export const useAuth = create<AuthState>(() => {
  const loggedIn = localStorage.getItem(loginKey) == '1'
  return { loggedIn: loggedIn }
})

export const userQuery: UseQueryOptions<UserDetails> = {
  queryKey: ['user'],
  queryFn: () => {
    const projectId = getProjectId()
    return get<UserDetails>(`${authUrl}/${projectId == 0 ? 'm' : `p/${projectId}`}/auth/user`)
  }
}

export const logoutMutationArgs: UseMutationOptions = {
  mutationKey: ['logout'],
  mutationFn: logoutApi,
  onSuccess: postLogout
}

export function isLoggedIn() {
  return useAuth.getState().loggedIn
}

export function login() {
  const currentState = useAuth.getState()
  if (!currentState.loggedIn) localStorage.setItem(loginKey, '1')
  queryClient.removeQueries({ queryKey: userQuery.queryKey })
  useAuth.setState({ loggedIn: true })
  saveTokenExpiry(0)
}

// Save expiry time for access token which has project IDs,
// API not related to any project have project ID as 0
export function saveTokenExpiry(projectId: number) {
  const current = new Date()
  current.setMinutes(current.getMinutes() + 58) // 58 - 2 minutes less than expiry of 60 minutes
  localStorage.setItem(projectId.toString(), current.getTime().toString())
}

export function hasToken(projectId: number): boolean {
  const stored = localStorage.getItem(projectId.toString())
  if (stored == null) return false
  const expiryTime = parseInt(stored)
  return expiryTime > Date.now()
}

export async function logout() {
  await withRetry(logoutApi)
  postLogout()
}

async function logoutApi() {
  await deletes(`${authUrl}/secure/logout`)
}

export function postLogout() {
  localStorage.removeItem(loginKey)
  queryClient.removeQueries({ queryKey: userQuery.queryKey })
  useAuth.setState({ loggedIn: false })
}
