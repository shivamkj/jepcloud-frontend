// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef } from 'react'
import { clsx } from 'ui/utils'

interface SwitchProps extends Omit<React.ComponentProps<'input'>, 'onChange'> {
  className?: string
  isOpen?: boolean
  onChange?: (isOpen: boolean) => void
}

export const Switch = forwardRef(__Switch)

function __Switch({ className, isOpen, onChange, ...props }: SwitchProps, ref: React.ForwardedRef<HTMLInputElement>) {
  return (
    <label className="inline-flex cursor-pointer items-center">
      <input
        type="checkbox"
        checked={isOpen}
        onChange={() => onChange?.(!isOpen)}
        className="peer sr-only"
        ref={ref}
        {...props}
      />
      <div
        className={clsx(
          'peer relative h-6 w-11 rounded-full bg-gray-200 dark:bg-gray-700',
          'peer-checked:after:translate-x-full peer-checked:after:border-gray-10 rtl:peer-checked:after:-translate-x-full',
          "after:absolute after:start-[2px] after:top-[2px] after:border-gray-300 after:bg-gray-10 after:content-['']",
          'after:size-5 after:rounded-full after:border after:transition-all peer-checked:bg-primary-600 dark:border-gray-600',
          className
        )}
      />
    </label>
  )
}
