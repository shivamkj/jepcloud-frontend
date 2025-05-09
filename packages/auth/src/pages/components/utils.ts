// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { authUrl } from 'auth/utils/helpers'
import { post } from 'core/request'

export async function startEmailLogin(email: string) {
  const code = await post<string>(`${authUrl}/login/start`, email)
  return { code, email }
}

// export async function startEmailSignup(data: SignupDetails) {
//   await post(`${authUrl}/signup/start`, data)
// }
