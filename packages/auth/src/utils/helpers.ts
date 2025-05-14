// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export const webUrl = 'https://jepcloud.com'

export const privacyLink = `${webUrl}/privacy-policy/`
export const termsLink = `${webUrl}/terms-and-conditions/`

export const authUrl = import.meta.env.PUBLIC_AUTH_URL as string

export function authRedirect(orgId: string) {
  const redirectUrl = `${authUrl}/secure/refresh?orgId=${orgId}`
  window.location.href = redirectUrl
}
