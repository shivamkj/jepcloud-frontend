// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Auth0Provider } from '@auth0/auth0-react'
import { ClerkProvider } from '@clerk/clerk-react'
import { getClerkPublishableKey } from './internal/utils'

export const enum AuthService {
  unknown = 0,
  clerk = 1,
  auth0 = 2,
}

interface Props {
  children: React.ReactNode
}

export function AuthProvider(props: Props) {
  const authService = getAuthService()

  if (authService == AuthService.clerk) {
    return (
      <ClerkProvider publishableKey={getClerkPublishableKey()} afterSignOutUrl="/">
        {props.children}
      </ClerkProvider>
    )
  } else if (authService == AuthService.auth0) {
    return (
      <Auth0Provider
        domain={import.meta.env.PUBLIC_AUTH0_DOMAIN}
        clientId={import.meta.env.PUBLIC_AUTH0_CLIENT_ID}
        authorizationParams={{
          redirect_uri: window.location.origin,
        }}>
        {props.children}
      </Auth0Provider>
    )
  }

  throw new Error('Unsupported provider')
}

export function getAuthService(): AuthService {
  return AuthService.clerk
}
