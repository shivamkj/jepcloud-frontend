// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { authRedirect, authUrl, useOrgId } from 'auth-custom/utils/helpers'
import { routes } from 'auth-custom/utils/routes'
import { DarkModeToggleFloating } from 'core/components/dark-mode'
import { RenderQueryPage, useQuery } from 'core/react-query'
import { get, post } from 'core/request'
import { withRetry } from 'core/retry'
import { Navigate, useLocation } from 'core/routing'
import { describeError } from 'core/utils'
import { useEffect, useRef, useState } from 'react'
import { Button } from 'ui/basic/button'
import { CodeInput } from 'ui/inputs/code-input'
import { AlertDanger } from 'ui/notify/alert'
import { Shell } from '../components/shell'

const qrCodeCanvasId = 'qr-code-4s39'

async function showTotpQrCode(details: TotpDetails) {
  const { renderQrCode } = await import('external-lib/qr-code')
  const qrData = `otpauth://totp/JepCloud:${details.email}?secret=${details.totpSecret}&issuer=JepCloud&period=30&digits=6&algorithm=SHA1`
  void renderQrCode(qrCodeCanvasId, qrData)
}

interface TotpDetails {
  email: string
  totpSecret: string
}

export default function Setup2Fa() {
  const orgId = useOrgId()
  if (Number.isNaN(orgId)) return <Navigate to={routes.root} replace />

  const { state: userId } = useLocation<number>()
  if (userId == null) return <Navigate to={routes.toLogin(orgId)} replace />

  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState<string>()
  const totpRef = useRef<HTMLInputElement>(null)

  const queryResult = useQuery<TotpDetails>({
    queryKey: ['totp'],
    queryFn: () => get<TotpDetails>(`${authUrl}/totp/code`, { query: { userId: userId.toString() } }),
  })
  const totpDetails = queryResult.data

  useEffect(() => {
    if (totpDetails != null) void showTotpQrCode(totpDetails)
  }, [totpDetails])

  async function handleVerification() {
    try {
      const totpCode = totpRef.current!.value
      if (totpCode.length != 6) {
        return setError('Enter complete 6 digit code')
      }
      setIsVerifying(true)
      if (error != null) setError(undefined)
      const body = {
        totp: totpCode,
        email: queryResult.data!.email,
        org: orgId,
        userId: userId,
      }
      await withRetry(() => post(`${authUrl}/totp/complete`, body))
      authRedirect(orgId)
    } catch (error) {
      setError(describeError(error).message)
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <>
      <RenderQueryPage
        result={queryResult}
        render={(totpDetails) => {
          return (
            <Shell
            // title="Setup 2FA"
            // description="We take security seriously, therefore 2FA is mandatory"
            >
              <div className="mb-4 space-y-6 pt-0">
                <div>
                  <h2 className="text-lg font-semibold">Step 1: Scan QR Code</h2>
                  <p className="mb-2 text-sm text-gray-600">
                    Scan this QR code with your authenticator app (e.g., &nbsp;
                    <ExternalLink name="2FAS" link="https://2fas.com/" />, &nbsp;
                    <ExternalLink name="Ente Auth" link="https://ente.io/auth/" />, &nbsp;
                    <ExternalLink name="Aegis" link="https://getaegis.app/" />, etc.)
                  </p>
                  <div className="flex justify-center">
                    <canvas id={qrCodeCanvasId} />
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold">(Optional): Manual Entry</h2>
                  <p className="mb-2 text-sm text-gray-600">
                    If you can't scan the QR code, enter this secret key manually in your app:
                  </p>
                  <code className="block rounded bg-gray-100 p-2 text-center">{totpDetails.totpSecret}</code>
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Step 2: Verify Setup</h2>
                  <p className="mb-2 text-sm text-gray-600">
                    Enter the 6-digit code from your authenticator app to verify the setup.
                  </p>
                  {error && <AlertDanger title={error} className="mb-2" />}
                  <CodeInput size="base" inputRef={totpRef} disabled={isVerifying} />
                </div>
              </div>
              <div className="flex items-center p-6 pt-0">
                <Button type="submit" className="w-full" onClick={handleVerification} loading={isVerifying}>
                  Verify and Continue
                </Button>
              </div>
            </Shell>
          )
        }}
      />
      <DarkModeToggleFloating />
    </>
  )
}

function ExternalLink({ name, link }: { name: string; link: string }) {
  return (
    <a className="text-base text-primary-600 hover:underline" href={link} target="_blank">
      {name}
    </a>
  )
}
