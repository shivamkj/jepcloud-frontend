// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useRef } from 'react'
import { Button } from 'ui/core/button'
import { CodeInput } from 'ui/inputs/code-input'
import { PhoneInput } from 'ui/inputs/phone-input'
import { allCountries } from './components/countries'
import { nextStep } from './components/onbording-step'
import { OnboardingShell } from './components/shell'
import { useVerification } from './components/verification-store'

const countryCodes = allCountries.map((e) => ({
  value: e.dial_code,
  label: `${e.flag} ${e.dial_code}`,
}))

export default function VerifyIdentity() {
  const phoneRef = useRef<HTMLInputElement>(null)
  const countryCodeRef = useRef<HTMLInputElement>(null)
  const otpRef = useRef<HTMLInputElement>(null)

  const verified = useVerification((s) => s.verified)
  const phoneAdded = useVerification((s) => s.phoneAdded)
  const error = useVerification((s) => s.error)
  const processing = useVerification((s) => s.processing)

  const { editPhone, verifyOtp, sendOtp } = useVerification.getState()

  function handleSendOtp() {
    sendOtp(phoneRef.current?.value, countryCodeRef.current?.value)
  }

  return (
    <OnboardingShell title="Verification" step={1}>
      <div className="my-6 flex flex-col items-end gap-2">
        <PhoneInput
          disabled={phoneAdded}
          phoneRef={phoneRef}
          countryCodeRef={countryCodeRef}
          countryCodes={countryCodes}
          wrapClass="self-stretch"
        />

        {!phoneAdded && (
          <Button onClick={handleSendOtp} loading={processing} size="sm">
            Send OTP
          </Button>
        )}

        {phoneAdded && !verified && (
          <Button variant="ghost" onClick={editPhone}>
            Edit
          </Button>
        )}
      </div>

      {phoneAdded && !verified && (
        <>
          <div className="mt-2 flex items-center justify-between">
            <CodeInput size="base" inputRef={otpRef} />
            <Button variant="outline" onClick={() => verifyOtp(otpRef.current?.value)} loading={processing}>
              Verify
            </Button>
          </div>

          <Resend sendOtp={handleSendOtp} />
        </>
      )}

      {verified && <p className="text-sm text-green-600">Mobile verified successfully!</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="p-4" />

      <Button className="w-full bg-primary-600 hover:bg-primary-700" disabled={!verified} onClick={nextStep}>
        Continue
      </Button>
    </OnboardingShell>
  )
}

function Resend({ sendOtp }: { sendOtp: () => void }) {
  const resendIn = useVerification((s) => s.resendIn)

  return (
    <div className="mt-2">
      {resendIn > 0 ? (
        <p className="text-sm text-gray-500">Resend in {resendIn}s</p>
      ) : (
        <Button variant="ghost" size="sm" onClick={sendOtp}>
          Resend OTP
        </Button>
      )}
    </div>
  )
}
