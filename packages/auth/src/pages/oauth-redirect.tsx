// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'auth/utils/routes'
import { navigate, useQueryParams } from 'core/routing'
import { ErrorMessage } from 'core/utils'
import { useEffect } from 'react'
import { SpinnerScreen } from 'ui/notify/spinner'

export default function OAuthRedirect() {
  const { error, new: isNew, success, org, userId } = useQueryParams()

  useEffect(() => {
    if (org == null) {
      return navigate(routes.error, { replace: true })
    }
    const finalUserId = parseInt(userId!)
    if (isNew) {
      navigate(routes.setup2FA, { state: { orgId: org, userId: finalUserId } })
    } else if (success) {
      navigate(routes.enter2FA, { state: { orgId: org, userId: finalUserId } })
    } else {
      navigate(routes.toLogin(org), { state: error ? getError(error) : unExpectedError(104) })
    }
  }, [])

  return <SpinnerScreen />
}

function getError(error: string): ErrorMessage {
  try {
    const separated = error.split('.')
    if (separated.length != 2) return unExpectedError(105)
    const errorCode = parseInt(separated[1])
    if (Number.isNaN(errorCode)) return unExpectedError(106)

    switch (errorCode) {
      case 45:
      case 46:
        return { message: 'Bad Request', description: `Error Code ${errorCode}` }
      case 47:
        return {
          message: 'User not Found',
          description: 'Please create your account first, or ask your company to add you',
        }
      case 48:
        return { message: 'Authentication Cancelled', description: 'Error Code 48' }
      case 49:
        return unExpectedError(49)
      default:
        return unExpectedError(107)
    }
  } catch {
    return unExpectedError(108)
  }
}

function unExpectedError(code: number): ErrorMessage {
  return { message: 'Unexpected Error', description: `Error Code ${code}` }
}
