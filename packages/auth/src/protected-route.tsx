// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useAuth0 } from '@auth0/auth0-react'
import { useClerk, useAuth as useClerkAuth } from '@clerk/clerk-react'
import { StytchB2B, useStytchMemberSession } from '@stytch/react/b2b'
import { AuthFlowType, B2BProducts } from '@stytch/vanilla-js/b2b'
import { SpinnerScreen } from 'ui/notify/spinner'
import { AuthService, getAuthService, stytch } from './auth-provider'

export function protectedRoute(route: React.ReactNode): React.ReactNode {
  const authService = getAuthService()

  if (authService == AuthService.clerk) {
    const clerk = useClerk()
    const { getToken } = useClerkAuth()

    if (!clerk.loaded) return <SpinnerScreen />

    if (clerk.isSignedIn) {
      void getToken().then(console.log)
      return route
    }
    const redirectUrl = 'http://localhost:5189/verify'
    void clerk.redirectToSignIn({
      signInForceRedirectUrl: redirectUrl,
      signInFallbackRedirectUrl: redirectUrl,
      redirectUrl: redirectUrl,
      signUpFallbackRedirectUrl: redirectUrl,
      signUpForceRedirectUrl: redirectUrl,
    })
    return <SpinnerScreen />
  } else if (authService == AuthService.auth0) {
    const auth0 = useAuth0()

    if (auth0.isLoading) return <SpinnerScreen />

    if (auth0.isAuthenticated) {
      void auth0.getAccessTokenSilently({ detailedResponse: true }).then((token) => console.log(token.id_token))
      return route
    }

    void auth0.loginWithRedirect()
    return <SpinnerScreen />
  } else if (authService == AuthService.stytch) {
    const { session } = useStytchMemberSession()

    if (session) {
      console.log(stytch!.session.getTokens())
      return route
    }

    const config = {
      products: [B2BProducts.emailMagicLinks, B2BProducts.oauth],
      sessionOptions: { sessionDurationMinutes: 60 },
      authFlowType: AuthFlowType.Discovery,
    }
    return <StytchB2B config={config} />
  }

  throw new Error('Unsupported provider')
}
