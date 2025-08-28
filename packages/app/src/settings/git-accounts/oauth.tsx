// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { apiUrl, oAuthSyncEvent } from 'app/shared/helpers'
import { addSyncEvent } from 'core/broadcast-channel'
import { useParams } from 'core/routing'
import { useEffect, useState } from 'react'
import { SpinnerScreen } from 'ui/notify/spinner'
import { ErrorPage } from 'ui/notify/status-page'

export default function GitOAuthPage() {
  const params = useParams<{ gitProvider?: string }>()
  const gitProvider = params.gitProvider == null ? 0 : parseInt(params.gitProvider)
  const isRedirectScreen = gitProvider > 0 && gitProvider < 6
  const [error, setError] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (isRedirectScreen) {
      // Redirect to backend for OAuth
      window.location.href = `${apiUrl}/git/oauth/${gitProvider}`
    } else {
      // Handle OAuth callback from from backend
      const urlParams = new URLSearchParams(window.location.search)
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
