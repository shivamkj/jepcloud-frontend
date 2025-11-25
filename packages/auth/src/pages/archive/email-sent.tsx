// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Shell } from 'auth/components/shell'
import { navigate } from 'fe/core/routing'
import { toast } from 'fe/core/toast-manager'
import { describeError } from 'fe/core/utils'
import { RrArrowSmallLeft } from 'fe/icons/rr/fi-rr-arrow-small-left'
import { RrEnvelope } from 'fe/icons/rr/fi-rr-envelope'
import { Button } from 'fe/ui/basic/button'
import { AlertDanger, AlertSuccess } from 'fe/ui/notify/alert'
import { useEffect, useState } from 'react'
// import { startEmailLogin, startEmailSignup } from '../../utils/helpers'

const resendAfter = 20 // in seconds

export default function AuthEmailSent() {
  // const { state } = useLocation()

  const [resendStatus, setResendStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [countdown, setCountdown] = useState<number>(resendAfter)

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  // if (state == null) return <Navigate to={routes.listProjects} />

  // const { email, signupData } = state
  // const signup = signupData != null
  const email = 'temp@jepcloud.com'

  function handleResend() {
    setResendStatus('loading')
    try {
      // await (signup ? startEmailSignup(signupData) : startEmailLogin(email))
      setResendStatus('success')
      setCountdown(resendAfter)
    } catch (error) {
      const { message, description } = describeError(error)
      toast.error(message, { description })
      setResendStatus('error')
    }
  }

  return (
    <Shell className="flex flex-col items-center gap-6">
      <div className="w-full text-left">
        <Button variant="ghost" className="flex items-center gap-2 text-sm" size="sm" onClick={() => navigate(-1)}>
          <RrArrowSmallLeft className="size-4" />
          Back
        </Button>
      </div>

      <div className="bg-primary-50 dark:bg-primary-900/20 rounded-full p-4">
        <RrEnvelope className="text-primary-600 dark:text-primary-400 size-10" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Check your inbox</h1>
        <p className="text-gray-500">
          {/* {signup
            ? 'Check your inbox to verify your email for creating your account at'
            : 'If you have a valid account, you should have received a link on'} */}
          &nbsp;
          <span className="font-medium text-gray-900">{email}</span>
        </p>
      </div>

      <p className="text-gray-700">Check spam & promotions also, if facing issue finding</p>

      {resendStatus === 'success' && <AlertSuccess title="Link resent successfully" />}

      {resendStatus === 'error' && <AlertDanger title="Failed to resend link" />}

      <div className="flex gap-2">
        <Button variant="outline" onClick={handleResend} disabled={resendStatus === 'loading' || countdown > 0}>
          {countdown > 0 ? `Resend link (${countdown}s)` : 'Resend link'}
        </Button>
      </div>
    </Shell>
  )
}
