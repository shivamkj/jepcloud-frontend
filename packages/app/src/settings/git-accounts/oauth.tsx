// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl, getUserDetails, oAuthSyncEvent } from 'app/shared/helpers'
import { routes } from 'app/shared/route-paths'
import { addSyncEvent } from 'core/broadcast-channel'
import { get } from 'core/request'
import { getProjectId, useLocation, useParams } from 'core/routing'
import { useEffect, useState } from 'react'
import { SpinnerScreen } from 'ui/notify/spinner'
import { ErrorPage } from 'ui/notify/status-page'

export default function GitOAuthPage() {
  const params = useParams<{ gitProvider?: string }>()
  const { pathname } = useLocation()
  const gitProvider = params.gitProvider == null ? 0 : parseInt(params.gitProvider)
  const isRedirect = pathname.startsWith('/git/redirect')
  const isGitAppInstall = pathname.startsWith(routes.githubAppInstall)
  const [error, setError] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (isRedirect || isGitAppInstall) {
      // Redirect to backend for OAuth
      void get<string>(`${apiUrl}/git/oauth-token`).then((token) => {
        const query = `token=${token}&uId=${getUserDetails().id}&pId=${getProjectId()}`
        window.location.href = isRedirect
          ? `${apiUrl}/git/oauth/${gitProvider}?${query}`
          : `${apiUrl}/git/install?${query}`
      })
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
