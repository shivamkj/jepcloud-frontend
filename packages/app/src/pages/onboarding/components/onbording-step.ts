// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UserDetails, userQueryKey } from 'app/utils/auth'
import { routes } from 'app/utils/route-paths'
import { queryClient, updateItem } from 'core/react-query'
import { navigate } from 'core/routing'

const lastStep = 3

export function getCurrentStep() {
  const user = queryClient.getQueryData<UserDetails>(userQueryKey)!
  return user.onboarding!
}

export function nextStep() {
  const step = getCurrentStep()
  if (step == lastStep) {
    updateItem<UserDetails>(userQueryKey, (user) => ({ ...user!, onboarding: undefined }))
    return
  }
  updateItem<UserDetails>(userQueryKey, (old) => ({ ...old!, onboarding: step + 1 }))
  navigate(onboardingRoute(), { replace: true })
}

export function onboardingRoute(): string {
  const step = getCurrentStep()
  switch (step) {
    case 1:
      return routes.verify
    case 2:
      return routes.createAccount
    case 3:
      return routes.setup2FA
    default:
      throw new Error('invalid step while rendering onboarding')
  }
}
