// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef } from 'react'
import { clsxJoin } from 'ui/utils'
import { Label } from './label'

interface TextareaProps extends React.ComponentProps<'textarea'> {
  label: string
  wrapClass?: string
}

export const Textarea = forwardRef(__Textarea)

export function __Textarea(
  { className, label, wrapClass, ...props }: TextareaProps,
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
        className={clsxJoin(
          'flex min-h-16 w-full rounded-md border border-gray-200 bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-gray-500 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          className
        )}
        {...props}
      />
    </div>
  )
}
