// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { authUrl, useOrgId } from 'auth-custom/utils/helpers'
import { routes } from 'auth-custom/utils/routes'
import { DarkModeToggleFloating } from 'core/components/dark-mode'
import { useMutation } from 'core/react-query'
import { post } from 'core/request'
import { navigate, Navigate, useLocation } from 'core/routing'
import { describeError } from 'core/utils'
import { RrExclamation } from 'icons/rr/fi-rr-exclamation'
import { useRef, useState } from 'react'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardFooter, CardHeader } from 'ui/basic/card'
import { CodeInput } from 'ui/inputs/code-input'
import { Label } from 'ui/inputs/label'
import { sendEmailOtp, SendOtpResponse } from '../components/utils'

export default function VerifyEmail() {
  const orgId = useOrgId()
  if (Number.isNaN(orgId)) return <Navigate to={routes.root} replace />

  const { state } = useLocation<SendOtpResponse>()
  if (state == null) return <Navigate to={routes.toLogin(orgId)} replace />

  const otpRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | undefined>(undefined)

  const { mutate, isPending } = useMutation({
    mutationFn: async (otp: string) => {
      const body = { org: orgId, states: [state.code], otp, email: state.email }
      return await post<{ first: boolean; userId: number }>(`${authUrl}/email/verify`, body)
    },
    onSuccess: (res) => {
      const route = res.first ? routes.toSetup2FA(orgId) : routes.toEnter2FA(orgId)
      navigate(route, { replace: true, state: res.userId })
    },
    onError: (error) => setError(describeError(error).message),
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
