// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { forwardRef, useId } from 'react'
import { clsx, clsxJoin } from 'ui/utils'

export function RadioGroup({ children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div role="radiogroup" {...props}>
      {children}
    </div>
  )
}

interface BaseRadioProps {
  value: number | string
  id?: string
  name?: string
  className?: string
  showCheckbox?: boolean
  children?: React.ReactNode
}

export const Radio = forwardRef(__Radio)

function __Radio(
  { children, className, showCheckbox = true, ...props }: BaseRadioProps,
  ref: React.ForwardedRef<HTMLInputElement>
) {
  return (
    <label className={className} htmlFor={props.id}>
      <input
        ref={ref}
        type="radio"
        className="peer sr-only" // Hidden input for native behavior
        {...props}></input>
      {showCheckbox && radioChecked}
      {showCheckbox && radioUnchecked}
      {children}
    </label>
  )
}

export const RadioBtn = forwardRef(__RadioBtn)

const radioBtnClass = clsxJoin(
  'flex items-center rounded border p-2 text-sm hover:bg-gray-100 cursor-pointer gap-2',
  'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50', // disabled style
  'has-[:checked]:border-2 has-[:checked]:border-primary-600 has-[:checked]:bg-gray-10' // checked style
)

function __RadioBtn({ className, children, ...props }: BaseRadioProps, ref: React.ForwardedRef<HTMLInputElement>) {
  const id = useId()

  return (
    <Radio id={id} className={clsx(radioBtnClass, className)} {...props} ref={ref} showCheckbox={false}>
      {children}
    </Radio>
  )
}

export const RadioCheckBox = forwardRef(__RadioCheckBox)

interface RadioCheckBox extends Omit<BaseRadioProps, 'children'> {
  label: string
}

const radioCheckBoxClass = clsx(radioBtnClass.replace('has-[:checked]:bg-gray-10', ''), 'gap-2')

function __RadioCheckBox({ className, label, ...props }: RadioCheckBox, ref: React.ForwardedRef<HTMLInputElement>) {
  const id = useId()

  return (
    <Radio id={id} className={clsx(radioCheckBoxClass, className)} {...props} ref={ref}>
      {label}
    </Radio>
  )
}

const radioUnchecked = <RadioCheck className="peer-checked:hidden" />
const radioChecked = <RadioCheck className="hidden peer-checked:flex" checked />

const radioCheckClass = clsxJoin(
  'flex size-4 items-center justify-center rounded-full border',
  'border-gray-300 peer-checked:border-primary-500', // checked style
  'bg-gray-100 peer-disabled:bg-gray-100 dark:bg-gray-950' // disabled style
)

function RadioCheck({ className, checked }: { className?: string; checked?: boolean }) {
  return (
    <div className={clsx(radioCheckClass, className)}>
      {checked && <div className="size-2 rounded-full bg-primary-500" />}
    </div>
  )
}
