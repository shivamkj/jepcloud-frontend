// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { login } from 'app/utils/auth'
import { apiUrl } from 'app/utils/helpers'
import { Shell } from 'auth/components/shell'
import { useMutation } from 'core/react-query'
import { post } from 'core/request'
import { useQueryParams } from 'core/routing'
import { RrShieldCheck } from 'icons/rr/fi-rr-shield-check'
import { Button } from 'ui/core/button'
import { AlertDanger } from 'ui/notify/alert'

function MagicLinkVerification() {
  const { code, email, secret, signup, userId, fn, ln } = useQueryParams()

  const { error, isSuccess, mutate } = useMutation({
    mutationKey: ['login'],
    mutationFn: async () => {
      const body = { code, email, secret, firstName: fn, lastName: ln, userId }
      await post(`${apiUrl}/${signup ? 'signup' : 'login'}/verify`, body)
    },
    onSuccess: login,
    onError: undefined,
  })

  return (
    <Shell className="m-2 flex flex-col items-center gap-6 p-8 text-center">
      {error != null && (
        <AlertDanger
          title="Authentication failed"
          description=" Invalid/Expired link. We couldn't verify your login. Please try again."
        />
      )}

      <div className="mb-2 flex flex-col items-center justify-center gap-4">
        <div className="rounded-full bg-gray-100 p-4">
          <RrShieldCheck className="size-8 text-primary-600" />
        </div>
        <div>
          <div className="text-center text-2xl">{signup ? 'Verify Email Request' : 'Secure Login Request'}</div>
          <div className="text-center text-sm text-gray-700">
            {signup ? 'Verify & Create your account' : 'Verify and Approve your login attempt'}
          </div>
        </div>
        {!isSuccess && (
          <div className="flex flex-col gap-2 text-center">
            <p className="text-sm text-gray-600">
              {signup
                ? 'Click button below to verify your email for creating your account'
                : 'Click button below to verify/approve this login request'}
            </p>
            <Button className="w-full" onClick={(_) => mutate()}>
              {signup ? 'Verify Email' : 'Verify Login Request'}
            </Button>
          </div>
        )}
      </div>
    </Shell>
  )
}

export default MagicLinkVerification
