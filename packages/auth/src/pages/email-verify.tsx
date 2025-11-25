// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { authUrl } from 'auth/utils/helpers'
import { authRoutes } from 'auth/utils/routes'
import { DarkModeToggleFloating } from 'fe/core/components/dark-mode'
import { useMutation } from 'fe/core/react-query'
import { post } from 'fe/core/request'
import { navigate, useLocation } from 'fe/core/routing'
import { Navigate } from 'fe/core/routing/components'
import { describeError } from 'fe/core/utils'
import { RrExclamation } from 'fe/icons/rr/fi-rr-exclamation'
import { Button } from 'fe/ui/basic/button'
import { Card, CardContent, CardFooter, CardHeader } from 'fe/ui/basic/card'
import { CodeInput } from 'fe/ui/inputs/code-input'
import { Label } from 'fe/ui/inputs/label'
import { useRef, useState } from 'react'
import { sendEmailOtp, SendOtpResponse } from '../components/utils'

export default function VerifyEmail() {
  const { state } = useLocation<SendOtpResponse>()
  if (state == null) return <Navigate to={authRoutes.login} replace />

  const otpRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | undefined>(undefined)

  const { mutate, isPending } = useMutation({
    mutationFn: async (otp: string) => {
      const body = { states: [state.code], otp, email: state.email }
      return await post<{ first: boolean; userId: number }>(`${authUrl}/email/verify`, body)
    },
    onSuccess: (res) => {
      const route = res.first ? authRoutes.setup2FA : authRoutes.enter2FA
      navigate(route, { replace: true, state: res.userId })
    },
    onError: (error) => setError(describeError(error).message)
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const code = otpRef.current?.value
    if (code?.length !== 6) {
      return setError('Please enter a valid 6-digit code')
    }
    if (error != undefined) setError(undefined)
    mutate(code)
  }

  async function handleResend() {
    await sendEmailOtp(state!.email)
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-md text-center">
        <CardHeader title="Two-Factor Authentication" description="Enter the 6-digit code sent to your email" />
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="my-4">
              <div className="my-4">
                <Label className="my-4 inline-block" htmlFor="2fa-code">
                  Authentication Code
                </Label>
                <CodeInput inputRef={otpRef} />
              </div>
              {error && (
                <div className="flex items-center justify-center gap-2 text-sm text-red-500">
                  <RrExclamation className="size-4" />
                  {error}
                </div>
              )}
            </div>
            <Button type="submit" className="w-full" loading={isPending}>
              Verify
            </Button>
          </form>
        </CardContent>
        <CardFooter>
          <Button variant="link" onClick={handleResend} className="w-full">
            Didn't receive a code? Resend
          </Button>
        </CardFooter>
      </Card>
      <DarkModeToggleFloating />
    </div>
  )
}
