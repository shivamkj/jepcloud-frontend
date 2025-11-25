// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { authUrl } from 'auth/utils/helpers'
import { post } from 'fe/core/request'
import { wait } from 'fe/core/utils'

export interface SendOtpResponse {
  code: string
  email: string
}

export async function sendEmailOtp(email: string): Promise<SendOtpResponse> {
  const code = await post<string>(`${authUrl}/email/send`, email)
  return { code, email }
}

export const getAccountsOptions = { queryKey: ['accounts'], queryFn: getExistingAccount }

export async function getExistingAccount() {
  await wait(500)
  return [
    // { id: 1, name: 'Jane Smith', email: 'jane.smith@example.com' },
    // { id: 2, name: 'John Doe', email: 'john.doe@example.com' },
  ]
}
