// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { DarkModeToggleFloating } from 'core/dark-mode'
import { RrExclamation } from 'icons/rr/fi-rr-exclamation'
import { useRef, useState } from 'react'
import { Button } from 'ui/core/button'
import { Card, CardContent, CardFooter, CardHeader } from 'ui/core/card'
import { CodeInput } from 'ui/inputs/code-input'
import { Label } from 'ui/inputs/label'

export default function Enter2FA() {
  const otpRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const formData = Object.fromEntries(new FormData(e.target as HTMLFormElement))
    console.log(formData)
    const code = '234422'
    // Here you would typically validate the code and send it to your backend
    if (code.length !== 6) {
      setError('Please enter a valid 6-digit code')
    } else {
      setError('')
      // TODO: Send code to backend for verification
      console.log('Submitting code:', code)
    }
  }

  function handleResend() {
    // TODO: Implement resend logic
    console.log('Resending code')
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
            <Button type="submit" className="w-full">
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
