// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

export const apiUrl = import.meta.env.PUBLIC_API_URL as string

export function getSecureRandom(length: number) {
  const array = new Uint8Array(length)
  crypto.getRandomValues(array)

  // Convert to a string using base64 and remove non-alphanumeric characters
  return btoa(String.fromCharCode.apply(null, array as any))
    .substring(0, length)
    .replace(/\+|\/|=/g, '')
}

export function portValidator(port: string) {
  const num = parseInt(port, 10)
  return !isNaN(num) && num >= 1 && num <= 65535
}
