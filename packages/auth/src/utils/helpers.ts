// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useParams } from 'core/routing'

export const webUrl = 'https://jepcloud.com'

export const privacyLink = `${webUrl}/privacy-policy/`
export const termsLink = `${webUrl}/terms-and-conditions/`

export const authUrl = import.meta.env.PUBLIC_AUTH_URL as string

export function authRedirect(orgId: number) {
  const redirectUrl = `${authUrl}/secure/refresh?org=${orgId}`
  window.location.href = redirectUrl
}

export function useOrgId(): number {
  const param = useParams<any>()
  if (param?.orgId == null) return NaN

  return parseInt(param?.orgId)
}

export function getClerkPublishableKey(): string {
  const PUBLISHABLE_KEY = import.meta.env.PUBLIC_CLERK_PUBLISHABLE_KEY
  if (!PUBLISHABLE_KEY) throw new Error('Missing Publishable Key')
  return PUBLISHABLE_KEY as string
}
