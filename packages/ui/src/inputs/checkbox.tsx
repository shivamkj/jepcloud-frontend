// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef } from 'react'

interface CheckboxProps {
  id?: string
  name?: string
  checked?: boolean
  disabled?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const Checkbox = forwardRef(__Checkbox)

// Have not added InputError in Checkbox, as different usage require different layouts,
// if using Checkbox as required field, must add InputError

export function __Checkbox(props: CheckboxProps, ref: React.ForwardedRef<HTMLInputElement>) {
  return <input type="checkbox" className="size-4 rounded accent-primary-600" ref={ref} {...props} />
}
