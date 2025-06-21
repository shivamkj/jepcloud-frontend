// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useQuery } from 'core/react-query'
import { useState } from 'react'
import { logout, userQueryArgs } from './auth'

export type LogoutFunc = () => {
  logOut: () => Promise<void>
  isPending: boolean
}

export function useLogout() {
  const [isLoading, setIsLoading] = useState(false)

  async function logOut() {
    try {
      setIsLoading(true)
      await logout()
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return { logOut: logOut, isPending: isLoading }
}

interface UserInfo {
  id: number
  firstName: string
  lastName: string | undefined | null
  fullName: string
  email: string
}

export function useUserInfo(): UserInfo {
  const { data } = useQuery({
    ...userQueryArgs,
    throwOnError: true,
  })

  return {
    id: data!.id,
    firstName: data!.firstName,
    lastName: data!.lastName,
    fullName: data!.firstName + ' ' + (data!.lastName ?? ''),
    email: data!.email,
  }
}
