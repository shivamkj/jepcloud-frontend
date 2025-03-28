// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { create } from 'core/lib'
import { queryClient, UseMutationOptions, UseQueryOptions } from 'core/react-query'
import { deletes, get } from 'core/request'
import { withRetry } from 'core/retry'
import { apiUrl } from './constants'

export interface UserDetails {
  id: number
  firstName: string
  lastName: string | undefined
  email: string
  onboarding: number | undefined
}

interface AuthState {
  loggedIn: boolean
  sessionEndTime: number | undefined
}

export const sessionTime = 60 * 60 * 1000 // 1 hour (in ms)

const loginKey = '_z-a'

export const useAuth = create<AuthState>(() => {
  const sessionTime = parseInt(localStorage.getItem(loginKey) ?? '', 10)
  const loggedIn = !Number.isNaN(sessionTime)
  return {
    loggedIn: loggedIn,
    sessionEndTime: loggedIn ? sessionTime : undefined,
  }
})

export const userQueryKey = ['user']

export const userQueryArgs: UseQueryOptions<UserDetails> = {
  queryKey: userQueryKey,
  queryFn: async () => {
    const res = await get<UserDetails>(apiUrl + '/auth/user')
    return res.data
  },
}

export const logoutMutationArgs: UseMutationOptions = {
  mutationKey: ['logout'],
  mutationFn: logoutApi,
  onSuccess: postLogout,
}

export function isLoggedIn() {
  return useAuth.getState().loggedIn
}

export function login() {
  saveSessionTime()
  queryClient.removeQueries({ queryKey: userQueryKey })
}

export function saveSessionTime() {
  const sessionEndTime = Date.now() + sessionTime
  localStorage.setItem(loginKey, sessionEndTime.toString())
  useAuth.setState({ loggedIn: true, sessionEndTime })
}

export async function logout() {
  await withRetry(logoutApi)
  postLogout()
}

async function logoutApi() {
  await deletes(`${apiUrl}/auth/logout`)
}

export function postLogout() {
  localStorage.removeItem(loginKey)
  queryClient.removeQueries({ queryKey: userQueryKey })
  useAuth.setState({ loggedIn: false })
}
