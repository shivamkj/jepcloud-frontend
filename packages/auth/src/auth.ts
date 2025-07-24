// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { create } from 'core/lib'
import { queryClient, UseMutationOptions, UseQueryOptions } from 'core/react-query'
import { deletes, get } from 'core/request'
import { withRetry } from 'core/retry'

export const apiUrl = import.meta.env.PUBLIC_API_URL as string

export interface UserDetails {
  id: number
  firstName: string
  lastName: string | undefined
  email: string
  onboarding: number | undefined
}

interface TokenState {
  token: string
  expiryTime: number
}

interface AuthState {
  loggedIn: boolean
  tokenDetails: Map<number, TokenState>
}

// Actual time would be 1 hour, 5 minute buffer to avoid invalid token
export const sessionTime = 55 * 60 * 1000 // 55 minutes (in ms)

const loginKey = '_z-a'

export const useAuth = create<AuthState>(() => {
  const loggedIn = localStorage.getItem(loginKey) == '1'
  return {
    loggedIn: loggedIn,
    tokenDetails: new Map()
  }
})

export const userQueryKey = ['user']

export const userQueryArgs: UseQueryOptions<UserDetails> = {
  queryKey: userQueryKey,
  queryFn: () => get<UserDetails>(`${apiUrl}/auth/user`)
}

export const logoutMutationArgs: UseMutationOptions = {
  mutationKey: ['logout'],
  mutationFn: logoutApi,
  onSuccess: postLogout
}

export function isLoggedIn() {
  return useAuth.getState().loggedIn
}

export function login(accessToken: string) {
  saveToken(0, accessToken) // By default projectId would be 0, meaning no project
  queryClient.removeQueries({ queryKey: userQueryKey })
}

export function saveToken(projectId: number, token: string) {
  const sessionEndTime = Date.now() + sessionTime
  const currentState = useAuth.getState()
  const updatedTokens = new Map(currentState.tokenDetails)
  if (!currentState.loggedIn) localStorage.setItem(loginKey, '1')
  updatedTokens.set(projectId, { expiryTime: sessionEndTime, token })
  useAuth.setState({ tokenDetails: updatedTokens, loggedIn: true })
}

export async function logout() {
  await withRetry(logoutApi)
  postLogout()
}

async function logoutApi() {
  await deletes(`${apiUrl}/secure/logout`)
}

export function postLogout() {
  localStorage.removeItem(loginKey)
  queryClient.removeQueries({ queryKey: userQueryKey })
  useAuth.setState({ loggedIn: false })
}
