// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseMutationOptions } from 'fe/core/react-query'
import { wait } from 'fe/core/utils'

export const logoutMutationArgs: UseMutationOptions = {
  mutationKey: ['logout'],
  mutationFn: async () => {
    await wait(100)
    console.log('TODO: Trigger Logout API')
  },
  onSuccess: () => {
    console.log('TODO: Logout Success API callback')
  }
}
