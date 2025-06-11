// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { privacyLink, termsLink } from 'auth-custom/utils/helpers'
import { clsx } from 'ui/utils'

export function TermsAndConditions({ className }: { className?: string }) {
  return (
    <p className={clsx('text-center text-xs text-gray-600', className)}>
      By proceeding, I agree to JepCloud's &nbsp;
      <a href={termsLink} target="_blank" className="border-b border-dotted border-gray-500">
        Terms of Service
      </a>
      &nbsp; and its &nbsp;
      <a href={privacyLink} target="_blank" className="border-b border-dotted border-gray-500">
        Privacy Policy
      </a>
    </p>
  )
}
