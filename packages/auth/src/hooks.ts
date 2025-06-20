// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { wait } from 'core/utils'
import { useState } from 'react'

export type LogoutFunc = () => {
  logOut: () => Promise<void>
  isPending: boolean
}

export function useLogout() {
  const [isLoading, setIsLoading] = useState(false)

  return {
    logOut: async () => {
      await wait(100)
      setIsLoading(false)
    },
    isPending: isLoading,
  }
}

interface UserInfo {
  id: string
  firstName: string
  lastName: string | undefined | null
  fullName: string
  email: string
}

export function useUserInfo(): UserInfo {
  return {
    id: '46779',
    firstName: 'John',
    lastName: undefined,
    fullName: 'John',
    email: 'john@jepcloud.com',
  }
}
