// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl, oAuthSyncEvent } from 'app/shared/helpers'
import { routes } from 'app/shared/route-paths'
import { addSyncEvent } from 'fe/core/broadcast-channel'
import { getProjectId, useLocation, useParams, useQueryParams } from 'fe/core/routing'
import { SpinnerScreen } from 'fe/ui/notify/spinner'
import { ErrorPage } from 'fe/ui/notify/status-page'
import { useEffect, useState } from 'react'

export default function GitOAuthPage() {
  const params = useParams<{ gitProvider?: string }>()
  const { pathname } = useLocation()
  const gitProvider = params.gitProvider == null ? 0 : parseInt(params.gitProvider)
  const isRedirect = pathname.endsWith(`/git/redirect/${gitProvider}`)
  const isGitAppInstall = pathname.startsWith(routes.githubAppInstall)
  const query = useQueryParams()
  const [error, setError] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (isRedirect) {
      // Redirect to backend for OAuth
      window.location.href = `${apiUrl}/p/${getProjectId()}/git/oauth/${gitProvider}`
    } else if (isGitAppInstall && query.pid != null) {
      window.location.href = `${apiUrl}/p/${query.pid}/git/install?uId=${query.uId ?? ''}`
    } else {
      // Handle OAuth callback from from backend
      const urlParams = new URLSearchParams(useLocation().search)
      if (urlParams.get('success') == '1') {
        addSyncEvent(oAuthSyncEvent)
        window.close()
      } else {
        setError(`Error code: ${urlParams.get('error') ?? '399'}`)
      }
    }
  }, [])

  return error == null ? <SpinnerScreen /> : <ErrorPage description={error} />
}
