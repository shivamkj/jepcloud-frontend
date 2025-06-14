// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Shell } from 'auth-custom/components/shell'
import { authUrl } from 'auth-custom/utils/helpers'
import { routes } from 'auth-custom/utils/routes'
import { useMutation } from 'core/react-query'
import { get } from 'core/request'
import { navigate } from 'core/routing'
import { describeError } from 'core/utils'
import { ArrowBigRightDash } from 'icons/lucide-react'
import { useRef } from 'react'
import { Button } from 'ui/basic/button'
import { Input } from 'ui/inputs/input'
import { AlertDanger } from 'ui/notify/alert'

export default function FindOrg() {
  const domainRef = useRef<HTMLInputElement>(null)

  const { error, isPending, mutate } = useMutation({
    mutationFn: async (domain: string) => get<number>(`${authUrl}/org/find?domain=${domain}`),
    onSuccess: async (orgId: number) => navigate(routes.toLogin(orgId)),
  })

  return (
    <Shell>
      <h1 className="mb-6 text-2xl font-semibold text-gray-900">Sign in to your account</h1>

      <div className="w-96 text-left">
        <Input name="email" label="Enter Jepcloud Admin URL/Domain" wrapClass="mb-4" ref={domainRef} />
        <Button
          className="mb-4 w-full"
          type="submit"
          onClick={(_) => mutate(domainRef.current!.value)}
          loading={isPending}>
          <ArrowBigRightDash className="mr-2 size-6" />
          Proceed
        </Button>
        {error && <AlertDanger title={describeError(error).message} />}
      </div>
    </Shell>
  )
}
