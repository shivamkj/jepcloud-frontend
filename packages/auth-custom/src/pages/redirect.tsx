// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Shell } from 'auth-custom/components/shell'
import { getOrgId } from 'auth-custom/utils/org-id'
import { routes } from 'auth-custom/utils/routes'
import { navigate } from 'core/routing'
import { describeError } from 'core/utils'
import { ArrowBigRightDash } from 'icons/lucide-react'
import { useRef, useState } from 'react'
import { Button } from 'ui/basic/button'
import { Input } from 'ui/inputs/input'
import { AlertDanger } from 'ui/notify/alert'

export default function AuthRedirect() {
  const domainRef = useRef<HTMLInputElement>(null)

  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState<string>()

  async function onSubmit() {
    try {
      setLoading(true)
      if (error) setError(undefined)
      const orgId = await getOrgId(domainRef.current!.value)
      navigate(routes.toLogin(orgId))
    } catch (err) {
      setError(describeError(err).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Shell>
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Sign in to your account</h1>

      <div className="w-96 text-left">
        <Input name="email" label="Enter Jepcloud Admin URL/Domain" wrapClass="mb-4" ref={domainRef} />
        <Button className="mb-4 w-full" type="submit" onClick={onSubmit} loading={isLoading}>
          <ArrowBigRightDash className="mr-2 size-6" />
          Proceed
        </Button>
        {error && <AlertDanger title={error} />}
      </div>
    </Shell>
  )
}
