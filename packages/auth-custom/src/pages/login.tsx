// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { authUrl, useOrgId } from 'auth-custom/utils/helpers'
import { routes } from 'auth-custom/utils/routes'
import { useMutation, useQuery } from 'core/react-query'
import { Navigate, navigate, useLocation } from 'core/routing'
import { toast } from 'core/toast-manager'
import { ErrorMessage, validEmail } from 'core/utils'
import { Google } from 'icons/custom/brands/google'
import { Microsoft } from 'icons/custom/brands/microsoft'
import { LogOut, Mail } from 'icons/lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from 'ui/basic/button'
import { Input } from 'ui/inputs/input'
import { AlertDanger } from 'ui/notify/alert'
import { SpinnerScreen } from 'ui/notify/spinner'
import { Account, AccountButton, ExistingAccount } from '../components/login-account'
import { Shell } from '../components/shell'
import { TermsAndConditions } from '../components/terms-and-conditions'
import { TextOverLine } from '../components/text-over-line'
import { getAccountsOptions, sendEmailOtp } from '../components/utils'

export default function Login() {
  const orgId = useOrgId()
  if (Number.isNaN(orgId)) return <Navigate to={routes.root} replace />
  const { state: error } = useLocation<ErrorMessage | undefined>()

  const emailRef = useRef<HTMLInputElement>(null)

  const { data: accounts, isFetching } = useQuery<Account[]>(getAccountsOptions)
  const accountsCount = accounts?.length ?? 0

  const { mutate, isPending } = useMutation({
    mutationFn: sendEmailOtp,
    onSuccess: (res) => navigate(routes.toEmailVerify(orgId), { state: res }),
  })

  function emailLogin() {
    const email = emailRef.current!.value
    if (!validEmail(email)) return toast.error('Invalid Email')
    mutate(email)
  }

  const [showExistingAccount, setShowExistingAccount] = useState(false)

  useEffect(() => setShowExistingAccount(accountsCount > 0), [accountsCount])

  if (isFetching) return <SpinnerScreen />

  return (
    <Shell>
      {error?.message && <AlertDanger title={error.message} description={error.description} className="mb-4" />}

      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Sign in to your account</h1>

      {/* Existing accounts section */}
      {accountsCount > 0 && showExistingAccount && (
        <div className="mb-2">
          <h2 className="mb-3 text-sm font-medium text-gray-700">Continue as</h2>
          <div className="space-y-2">
            {accounts!.map((account) => (
              <ExistingAccount key={account.id} account={account} />
            ))}
          </div>

          <AccountButton onClick={(_) => setShowExistingAccount(false)} title="Use another Account" />

          <Button
            variant="ghost"
            size="sm"
            className="mt-2 flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
            <LogOut className="size-3" />
            Sign out all accounts
          </Button>
        </div>
      )}

      {/* New Login Section */}
      {!showExistingAccount && (
        <>
          {/* Email login section */}
          <div className="text-left">
            <Input name="email" label="Email" type="email" wrapClass="mb-4" ref={emailRef} />
            <Button className="w-full" type="submit" loading={isPending} onClick={emailLogin}>
              <Mail className="mr-2 size-4" />
              Continue with Email
            </Button>
          </div>

          {accountsCount > 0 && (
            <AccountButton onClick={(_) => setShowExistingAccount(true)} title="Use existing Account" />
          )}

          {/* OAuth providers section */}
          <TextOverLine text="Or Continue With" />

          <div className="mb-6 grid grid-cols-2 gap-3">
            <a href={`${authUrl}/oauth/redirect/google/${orgId}`} className="w-full">
              <Button variant="outline" className="w-full justify-center">
                <Google className="mr-2 size-4" />
                Google
              </Button>
            </a>

            <a href={`${authUrl}/oauth/redirect/microsoft/${orgId}`} className="w-full">
              <Button variant="outline" className="w-full justify-center">
                <Microsoft className="mr-2 size-4" />
                Microsoft
              </Button>
            </a>
          </div>
        </>
      )}

      <TermsAndConditions className="mb-4" />
    </Shell>
  )
}
