// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef } from 'react'
import { clsx } from 'ui/utils'
import { InputError } from './error'
import { Label } from './label'

interface TextareaProps extends React.ComponentProps<'textarea'> {
  label?: string
  wrapClass?: string
}

export const Textarea = forwardRef(__Textarea)

export function __Textarea(
  { className, name, label, wrapClass, ...props }: TextareaProps,
  ref: React.ForwardedRef<HTMLTextAreaElement>
) {
  return (
    <div className={wrapClass}>
      {label && (
        <Label className="mb-1.5" htmlFor={props.id}>
          {label}
        </Label>
      )}
      <textarea
        ref={ref}
        name={name}
        className={clsx(
          'outline-focus-input flex min-h-16 w-full rounded-md border bg-transparent px-3 py-2 shadow-sm disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
      {/* @ts-expect-error */}
      <InputError name={name} />
    </div>
  )
}
