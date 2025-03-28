// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/utils/constants'
import { post } from 'core/request'
import { SignupDetails } from '../signup'

export async function startEmailLogin(email: string) {
  const { data } = await post<string>(`${apiUrl}/login/start`, email)
  return { code: data, email }
}

export async function startEmailSignup(data: SignupDetails) {
  await post(`${apiUrl}/signup/start`, data)
}
