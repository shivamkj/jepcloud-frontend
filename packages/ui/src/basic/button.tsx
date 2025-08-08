// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef } from 'react'
import { Spinner } from 'ui/notify/spinner'
import { cva } from 'ui/utils'

// Base button style is configured in index.css
export const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary-600 text-gray-10 hover:bg-primary-800',
        destructive: 'bg-red-700 text-gray-10 hover:bg-red-600',
        outline: 'border hover:bg-gray-100',
        ghost: 'hover:bg-gray-200',
        link: 'text-primary-600 underline-offset-4 hover:underline'
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        md: 'h-11 rounded-md px-8',
        lg: 'h-12 rounded-md px-8',
        icon: 'size-10',
        null: ''
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

export interface ButtonProps {
  children?: React.ReactNode
  title?: string
  type?: 'submit' | 'reset' | 'button' | undefined
  disabled?: boolean | undefined
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  className?: string
  variant?: 'default' | 'destructive' | 'outline' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  loading?: boolean
}

export const Button = forwardRef(__Button)

function __Button(
  { className, variant, size, loading, title, children, type, ...props }: ButtonProps,
  ref: React.ForwardedRef<HTMLButtonElement>
) {
  return (
    <button
      ref={ref}
      className={buttonVariants({ variant, size, className })}
      // Important to add default type as button, otherwise non-submit button inside forms would cause bugs
      type={type ?? 'button'}
      disabled={loading}
      {...props}>
      {loading ? <Spinner size="sm" /> : (title ?? children)}
    </button>
  )
}
