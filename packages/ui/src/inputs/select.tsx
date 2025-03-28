// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { size } from '@floating-ui/react'
import { RrCaretDown } from 'icons/rr/fi-rr-caret-down'
import { useState } from 'react'
import { Path, useController } from 'react-hook-form'
import { Popover, PopoverContent, PopoverContext, PopoverTrigger } from 'ui/interactive/popover'
import { clsx, DisallowNever, getContext } from 'ui/utils'
import { getFormContext } from '../form'
import { InputError } from './error'
import { Label } from './label'

type SelectValue = number | string

export interface SelectOption {
  value: SelectValue
  label: string
  icon?: React.JSX.Element
}

interface BaseSelectProps {
  options: SelectOption[]
  label?: string
  value?: SelectValue
  placeholder?: string
  disabled?: boolean
  triggerClass?: string
  wrapClass?: string
  maxHeight?: string
}

interface FormSelectProps<T> extends BaseSelectProps {
  name: Path<T>
}

export function Select<T>({ name, ...props }: FormSelectProps<DisallowNever<T>>) {
  const ctx = getFormContext()!
  const {
    field: { onChange, value, ref, disabled },
  } = useController({
    name: name,
    control: ctx.formHook.control,
    rules: ctx.schema[name],
  })

  return (
    <SelectInner
      {...props}
      name={name}
      value={value}
      onChange={onChange}
      inputRef={ref}
      disabled={disabled}
      errorComponent={<InputError name={name} />}
    />
  )
}

interface SelectRawProps extends BaseSelectProps {
  name?: string
  inputRef?: React.RefObject<HTMLInputElement>
}

export function SelectRaw({ name, ...props }: SelectRawProps) {
  const [value, setValue] = useState<SelectValue | undefined>(props.value)

  return <SelectInner {...props} name={name} value={value} onChange={(e) => setValue(e)} />
}

interface SelectInnerProps extends BaseSelectProps {
  name?: string
  value: SelectValue | undefined
  onChange: (e: SelectValue) => void
  errorComponent?: React.ReactElement
  inputRef?: React.ForwardedRef<HTMLInputElement>
}

function SelectInner({
  options,
  label,
  placeholder,
  triggerClass,
  wrapClass,
  maxHeight,
  disabled,
  value,
  onChange,
  errorComponent,
  inputRef,
  ...props
}: SelectInnerProps) {
  function renderSelectedValue() {
    const selected = options.find((v) => v.value == value)!
    return <SelectOption option={selected} />
  }

  return (
    <div className={wrapClass}>
      <input type="hidden" className="sr-only" value={value ?? ''} ref={inputRef} disabled={disabled} {...props} />
      <Popover
        placement="bottom-start"
        middleware={[
          size({
            apply({ rects, elements }) {
              Object.assign(elements.floating.style, {
                maxHeight: maxHeight ?? '300px',
                minWidth: `${rects.reference.width}px`,
              })
            },
            padding: 10,
          }),
        ]}>
        {label && <Label className="mb-1.5 block">{label}</Label>}
        <PopoverTrigger
          className={clsx(
            'outline-focus-select group flex w-full cursor-pointer items-center justify-between rounded border pr-2 disabled:cursor-not-allowed disabled:opacity-50',
            triggerClass
          )}
          disabled={disabled}>
          <div className="flex items-center p-2 text-sm">
            <span className="text-gray-700">
              {value == null ? (placeholder ?? 'Select Please') : renderSelectedValue()}
            </span>
          </div>
          <RrCaretDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
        </PopoverTrigger>
        {errorComponent}
        <PopoverContent className="overflow-y-auto">
          {options.map((opt, index) => (
            <SelectOption key={index} onSelect={onChange} option={opt} className="p-2 hover:bg-gray-100" />
          ))}
        </PopoverContent>
      </Popover>
    </div>
  )
}

interface SelectOptionProps {
  option: SelectOption
  className?: string
  onSelect?: (value: SelectValue) => void
}

function SelectOption({ onSelect, option, className }: SelectOptionProps) {
  const { setOpen } = getContext(PopoverContext)

  function _onSelect() {
    setOpen(false)
    onSelect?.(option.value)
  }

  return (
    <div onClick={_onSelect} className={clsx('flex cursor-pointer items-center text-sm', className)}>
      {option.icon && option.icon}
      <span className="ml-2 line-clamp-1 text-gray-950">{option.label}</span>
    </div>
  )
}
