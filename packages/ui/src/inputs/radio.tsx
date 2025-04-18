// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef, useId } from 'react'
import { clsx, clsxJoin } from 'ui/utils'
import { Label } from './label'

export function RadioGroup({ children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div role="radiogroup" {...props}>
      {children}
    </div>
  )
}

interface RadioProps {
  value: number | string
  id?: string
  name?: string
  label?: string
  className?: string
  children?: React.ReactNode
}

export const Radio = forwardRef(__Radio)

const radioClass = clsxJoin(
  'flex items-center',
  'cursor-pointer has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50', // disabled style
  'has-[:checked]:border-2 has-[:checked]:border-primary-600' // checked style
)

function __Radio(
  { value, className, children, label, ...props }: RadioProps,
  ref: React.ForwardedRef<HTMLInputElement>
) {
  const id = useId()

  return (
    <label htmlFor={id} className={clsx(radioClass, className)}>
      <input
        ref={ref}
        type="radio"
        id={id}
        value={value}
        className="peer sr-only" // Hidden input for native behavior
        {...props}
      />
      <RadioCheckBox className="hidden peer-checked:flex" checked />
      <RadioCheckBox className="peer-checked:hidden" />
      {label ? <span className="ml-2">{label}</span> : children}
    </label>
  )
}

interface RadioBtnProps extends Omit<RadioProps, 'children' | 'label'> {
  label: string | React.ReactNode
  icon?: React.ReactNode
}

export const RadioBtn = forwardRef(__RadioBtn)

function __RadioBtn({ label, icon, className, ...props }: RadioBtnProps, ref: React.ForwardedRef<HTMLInputElement>) {
  return (
    <Radio className={clsx('rounded border p-1.5 hover:bg-gray-100', className)} {...props} ref={ref}>
      <span className="ml-2 flex items-center gap-2">
        {icon}
        {label}
      </span>
    </Radio>
  )
}

interface RadioGroupItemProps extends Omit<RadioProps, 'label'> {
  label?: React.ReactNode
}

export const RadioGroupItem = forwardRef(__RadioGroupItem)

function __RadioGroupItem(
  { label, className, ...props }: RadioGroupItemProps,
  ref: React.ForwardedRef<HTMLInputElement>
) {
  return (
    <Label className={className} htmlFor={props.id}>
      <input
        ref={ref}
        type="radio"
        className="peer sr-only" // Hidden input for native behavior
        {...props}></input>
      <RadioCheckBox className="hidden peer-checked:flex" checked />
      <RadioCheckBox className="peer-checked:hidden" />
      {label}
    </Label>
  )
}

const radioCheckBoxClass = clsxJoin(
  'flex size-4 items-center justify-center rounded-full border',
  'border-gray-300 peer-checked:border-primary-500', // checked style
  'bg-gray-100 peer-disabled:bg-gray-100 dark:bg-gray-950' // disabled style
)

function RadioCheckBox({ className, checked }: { className?: string; checked?: boolean }) {
  return (
    <div className={clsx(radioCheckBoxClass, className)}>
      {checked && <div className="size-2 rounded-full bg-primary-500" />}
    </div>
  )
}
