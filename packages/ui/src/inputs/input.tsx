// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef } from 'react'
import { clsx } from 'ui/utils'
import { InputError } from './error'
import { Label } from './label'

interface TextInputProps {
  name?: string
  id?: string
  label?: string
  description?: string
  wrapClass?: string
  value?: string | number
  className?: string
  type?: 'text' | 'number' | 'email' | 'url' | 'password' | 'tel'
  placeholder?: string
  disabled?: boolean
  readOnly?: boolean
  onChange?: React.ChangeEventHandler<HTMLInputElement> | undefined
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement> | undefined
  onBlur?: React.FocusEventHandler<HTMLInputElement> | undefined
}

export const Input = forwardRef(__Input)

function __Input(
  { description, label, wrapClass, className, name, ...props }: TextInputProps,
  ref: React.ForwardedRef<HTMLInputElement>
) {
  const id = props.id ?? name

  return (
    <div className={wrapClass}>
      {label && (
        <Label className="mb-1.5 block" htmlFor={id}>
          {label}
        </Label>
      )}
      {description && <p className="text-xs text-gray-800">{description}</p>}
      <input
        ref={ref}
        className={clsx(
          'outline-focus-input w-full rounded-md border bg-inherit px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        name={name}
        id={id}
        {...props}
      />
      {/* @ts-expect-error */}
      <InputError name={name} />
    </div>
  )
}
