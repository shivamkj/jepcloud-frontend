// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef } from 'react'

type CheckboxProps = React.HTMLAttributes<HTMLInputElement>

export const Checkbox = forwardRef(__Checkbox)

export function __Checkbox(props: CheckboxProps, ref: React.ForwardedRef<HTMLInputElement>) {
  return <input type="checkbox" className="size-4 rounded accent-primary-600" ref={ref} {...props} />
}
