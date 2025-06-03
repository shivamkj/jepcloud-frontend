// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { size } from '@floating-ui/react'
import { RrCaretDown } from 'icons/rr/fi-rr-caret-down'
import { useEffect, useRef, useState } from 'react'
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

export interface BaseSelectProps {
  label?: string
  value?: SelectValue
  placeholder?: string
  disabled?: boolean
  triggerClass?: string
  wrapClass?: string
  maxHeight?: string
  readOnly?: boolean
}

export interface FormSelectProps<T> extends BaseSelectProps {
  name: Path<T>
  options: SelectOption[]
  renderOption?: RenderOption
  deps?: React.DependencyList
}

export function Select<T>({
  name,
  options,
  renderOption = defaultRenderOption,
  deps = [],
  ...props
}: FormSelectProps<DisallowNever<T>>) {
  const ctx = getFormContext()
  const {
    field: { onChange, value, ref, disabled },
  } = useController({
    name: name,
    control: ctx.formHook.control,
    rules: ctx.schema.shape[name],
    disabled: props.disabled,
  })
  const firstRender = useRef<boolean>(true)

  // Use useEffect to reset the value when options change and current selected value isn't in options
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const selected = ctx.formHook.getValues(name)
    if (selected != null) ctx.formHook.resetField(name)
  }, deps)

  return (
    <SelectInner
      {...props}
      name={name}
      value={value}
      options={options}
      onChange={onChange}
      inputRef={ref}
      disabled={disabled}
      errorComponent={<InputError name={name} />}
      renderOptions={renderOption}
    />
  )
}

interface SelectRawProps extends BaseSelectProps {
  name?: string
  inputRef?: React.RefObject<HTMLInputElement>
  options: SelectOption[]
  onChange?: (e: SelectValue) => void
}

export function SelectRaw({ name, onChange, ...props }: SelectRawProps) {
  const [value, setValue] = useState<SelectValue | undefined>(props.value)

  return (
    <SelectInner
      {...props}
      name={name}
      value={value}
      onChange={(e) => {
        setValue(e)
        onChange?.(e)
      }}
      renderOptions={defaultRenderOption}
    />
  )
}

interface SelectInnerProps extends BaseSelectProps {
  name?: string
  value: SelectValue | undefined
  options: SelectOption[]
  onChange: (e: SelectValue) => void
  renderOptions: RenderOption
  errorComponent?: React.ReactElement
  inputRef?: React.ForwardedRef<HTMLInputElement>
}

export function SelectInner({
  options,
  label,
  placeholder,
  triggerClass,
  wrapClass,
  maxHeight,
  disabled,
  value,
  renderOptions,
  onChange,
  errorComponent,
  inputRef,
  readOnly,
}: SelectInnerProps) {
  function renderSelectedValue() {
    const selected = options.find((v) => v.value == value)
    // selected would be null, when options are dynamic and have changed.
    if (selected == null) return placeholder ?? 'Select Please'
    return <SelectOption option={selected} renderSelected />
  }

  return (
    <div className={wrapClass}>
      <input
        type="hidden"
        className="sr-only"
        value={value ?? ''}
        ref={inputRef}
        disabled={disabled}
        readOnly={readOnly}
      />
      <Popover
        placement="bottom-start"
        fallbackPlacements={['top-start']}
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
            'outline-focus-select group flex w-full cursor-pointer items-center justify-between rounded border pr-2',
            triggerClass
          )}
          style={disabled ? { cursor: 'not-allowed', opacity: 0.5 } : undefined}
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          disabled={readOnly || disabled}>
          <div className="flex items-center p-2 text-sm">
            <span className="text-gray-700">
              {/* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition */}
              {value == null || options == null ? (placeholder ?? 'Select Please') : renderSelectedValue()}
            </span>
          </div>
          {!readOnly && <RrCaretDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />}
        </PopoverTrigger>
        {errorComponent}
        <PopoverContent className="overflow-y-auto">{renderOptions(options, onChange)}</PopoverContent>
      </Popover>
    </div>
  )
}

type RenderOption = (options: SelectOption[], onChange: (e: SelectValue) => void) => React.ReactNode

function defaultRenderOption(options: SelectOption[], onChange: (e: SelectValue) => void) {
  return options.map((opt, index) => <SelectOption key={index} onSelect={onChange} option={opt} />)
}

interface SelectOptionProps {
  option: SelectOption
  renderSelected?: boolean
  onSelect?: (value: SelectValue) => void
}

const selectOptionClass = 'flex cursor-pointer items-center text-sm'
const selectOptionClassV2 = selectOptionClass + ' p-2 hover:bg-gray-100'

export function SelectOption({ onSelect, option, renderSelected = false }: SelectOptionProps) {
  const { setOpen } = getContext(PopoverContext)

  function _onSelect() {
    setOpen(false)
    onSelect?.(option.value)
  }

  return (
    <div onClick={_onSelect} className={renderSelected ? selectOptionClass : selectOptionClassV2}>
      {option.icon && option.icon}
      <span className="ml-2 line-clamp-1 text-gray-950">{option.label}</span>
    </div>
  )
}
