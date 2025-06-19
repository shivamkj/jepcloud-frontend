// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/shared/route-paths'
import { queryClient } from 'core/react-query'
import { navigate } from 'core/routing'

const lastStep = 3

const userQueryKey = ['user']

interface UserDetails {
  id: number
  firstName: string
  lastName: string | undefined
  email: string
  onboarding: number | undefined
}

export function getCurrentStep() {
  const user = queryClient.getQueryData<UserDetails>(userQueryKey)!
  return user.onboarding!
}

export function nextStep() {
  const step = getCurrentStep()
  if (step == lastStep) {
    queryClient.setQueryData<UserDetails>(userQueryKey, (user) => ({ ...user!, onboarding: undefined }))
    return
  }
  queryClient.setQueryData<UserDetails>(userQueryKey, (old) => ({ ...old!, onboarding: step + 1 }))
  navigate(onboardingRoute(), { replace: true })
}

export function onboardingRoute(): string {
  const step = getCurrentStep()
  switch (step) {
    case 1:
      return routes.verify
    case 2:
      return routes.createAccount
    default:
      throw new Error('invalid step while rendering onboarding')
  }
}
