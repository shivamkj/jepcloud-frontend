// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl } from 'app/utils/constants'
import { routes } from 'app/utils/route-paths'
import { useMutation } from 'core/react-query'
import { Link, navigate, useLocation } from 'core/routing'
import { toast } from 'core/toast-manager'
import { ErrorMessage, validEmail } from 'core/utils'
import { Google } from 'icons/custom/brands/google'
import { Microsoft } from 'icons/custom/brands/microsoft'
import { useRef } from 'react'
import { Button } from 'ui/core/button'
import { Input } from 'ui/inputs/input'
import { AlertDanger } from 'ui/notify/alert'
import { Shell } from './components/shell'
import { TermsAndConditions } from './components/terms-and-conditions'
import { TextOverLine } from './components/text-over-line'
import { startEmailLogin } from './components/utils'

export default function Login() {
  const { state: error } = useLocation<ErrorMessage | undefined>()

  const emailRef = useRef<HTMLInputElement>(null)

  const { mutate, isPending } = useMutation({
    mutationFn: startEmailLogin,
    onSuccess: (args) => navigate(routes.emailSent, { state: args }),
  })

  function emailLogin() {
    const email = emailRef.current!.value
    if (!validEmail(email)) return toast.error('Invalid Email')
    mutate(email)
  }

  return (
    <Shell>
      {error && <AlertDanger title={error.message} description={error.description} className="mb-4" />}

      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Sign in to your account</h1>

      <div className="text-left">
        <Input name="email" label="Email" type="email" wrapClass="mb-4" ref={emailRef} />
        <Button className="w-full" type="submit" loading={isPending} onClick={emailLogin}>
          Proceed
        </Button>
      </div>

      <TextOverLine text="Or Login With" />

      <div className="mb-6">
        <a href={`${apiUrl}/oauth/google`}>
          <Button variant="outline" className="mr-4 px-8">
            <Google className="mr-2 size-6" />
            Google
          </Button>
        </a>

        <a href={`${apiUrl}/oauth/microsoft`}>
          <Button variant="outline" className="px-8">
            <Microsoft className="mr-2 size-6" />
            Microsoft
          </Button>
        </a>
      </div>

      <TermsAndConditions className="mb-6" />

      <Link to={routes.signup} className="mb-6">
        <Button size="sm" variant="ghost" className="text-sm" title="Create New Account" />
      </Link>
    </Shell>
  )
}
