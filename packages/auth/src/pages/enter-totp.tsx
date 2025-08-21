// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { login } from 'auth/auth'
import { authUrl } from 'auth/utils/helpers'
import { authRoutes } from 'auth/utils/routes'
import { DarkModeToggleFloating } from 'core/components/dark-mode'
import { useMutation } from 'core/react-query'
import { post } from 'core/request'
import { useLocation } from 'core/routing'
import { Navigate } from 'core/routing/components'
import { describeError } from 'core/utils'
import { useRef, useState } from 'react'
import { Button } from 'ui/basic/button'
import { Card, CardContent, CardHeader } from 'ui/basic/card'
import { CodeInput } from 'ui/inputs/code-input'
import { Label } from 'ui/inputs/label'
import { AlertDanger } from 'ui/notify/alert'

export default function Enter2FA() {
  const { state: userId } = useLocation<number>()
  if (userId == null) return <Navigate to={authRoutes.login} replace />

  const otpRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | undefined>(undefined)

  const { mutate, isPending } = useMutation({
    mutationFn: async (totp: string) => post<string>(`${authUrl}/totp/verify`, { userId, totp }),
    onSuccess: (token) => login(token),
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

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-md text-center">
        <CardHeader title="Two-Factor Authentication" description="Enter the 6-digit TOTP from your Authenticator" />
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="my-4">
              <div className="my-4">
                <Label className="my-4 inline-block" htmlFor="2fa-code">
                  TOTP Code
                </Label>
                <CodeInput inputRef={otpRef} />
              </div>
              {error && <AlertDanger title={error} />}
            </div>
            <Button type="submit" className="w-full" loading={isPending}>
              Verify
            </Button>
          </form>
        </CardContent>
      </Card>
      <DarkModeToggleFloating />
    </div>
  )
}
