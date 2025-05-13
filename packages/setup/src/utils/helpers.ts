// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseMutationOptions } from 'core/react-query'

export const apiUrl = import.meta.env.PUBLIC_AUTH_URL as string

export const logoutMutationArgs: UseMutationOptions = {
  mutationKey: ['logout'],
  mutationFn: async () => {
    console.log('TODO: Trigger Logout API')
  },
  onSuccess: () => {
    console.log('TODO: Logout Success API callback')
  },
}
