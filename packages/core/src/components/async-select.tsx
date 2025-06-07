// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { QueryFunction, QueryKey, useQuery } from '@tanstack/react-query'
import { describeError } from 'core/utils'
import { Search } from 'icons/lucide-react'
import { RrCaretDown } from 'icons/rr/fi-rr-caret-down'
import { useEffect, useRef, useState } from 'react'
import { size } from 'ui/floating-ui'
import { getFormContext, Path, useController } from 'ui/form'
import { InputError } from 'ui/inputs/error'
import { Label } from 'ui/inputs/label'
import { Popover, PopoverContent, PopoverContext, PopoverTrigger } from 'ui/interactive/popover'
import { AlertDanger } from 'ui/notify/alert'
import { Spinner } from 'ui/notify/spinner'
import { clsx, DisallowNever, getContext } from 'ui/utils'
import { Separator } from 'ui/utils/separator'
import { s } from '../form'

type SelectedValue = number | string

export interface SelectOption {
  value: SelectedValue
  label: string
}

interface BaseAsyncSelectProps {
  queryKey: QueryKey
  queryFn: QueryFunction<SelectOption[]>
  renderOptions?: RenderOption
  showSearch?: boolean
  label?: string
  placeholder?: string
  disabled?: boolean
  triggerClass?: string
  wrapClass?: string
  maxHeight?: string
}

interface AsyncSelectProps<T> extends BaseAsyncSelectProps {
  name: Path<T>
  deps?: React.DependencyList
}

export const selectValue = s.object({
  value: s.string(),
  label: s.string(),
})

export function AsyncSelect<T>({ name, deps = [], ...props }: AsyncSelectProps<DisallowNever<T>>) {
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
    <AsyncSelectBase
      {...props}
      selected={value}
      onSelect={onChange}
      inputRef={ref}
      disabled={disabled}
      inputErrors={<InputError name={name} />}
    />
  )
}

export function AsyncSelectRaw(props: BaseAsyncSelectProps) {
  const [selected, setSelected] = useState<SelectOption | undefined>(undefined)

  return <AsyncSelectBase selected={selected} onSelect={setSelected} {...props} />
}

interface AsyncSelectBaseProps extends BaseAsyncSelectProps {
  selected: SelectOption | undefined
  onSelect: (v: SelectOption) => void
  inputRef?: React.ForwardedRef<HTMLInputElement>
  inputErrors?: React.ReactElement
}

function AsyncSelectBase(props: AsyncSelectBaseProps) {
  return (
    <div className={props.wrapClass}>
      <Popover
        placement="bottom-start"
        fallbackPlacements={['top-start']}
        middleware={[
          size({
            apply({ rects, elements }) {
              Object.assign(elements.floating.style, {
                maxHeight: props.maxHeight ?? '300px',
                minWidth: `${rects.reference.width}px`,
              })
            },
            padding: 10,
          }),
        ]}>
        {props.label && <Label className="mb-1.5 block">{props.label}</Label>}
        <PopoverTrigger
          className={clsx(
            'outline-focus-select group flex w-full cursor-pointer items-center justify-between rounded border pr-2 disabled:cursor-not-allowed disabled:opacity-50',
            props.triggerClass
          )}>
          <div className="flex items-center p-2 text-sm">
            <span className="text-gray-700">
              {props.selected == null ? (
                (props.placeholder ?? 'Select Please')
              ) : (
                <SelectOption option={props.selected} renderSelected />
              )}
            </span>
          </div>
          <RrCaretDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
        </PopoverTrigger>
        <PopoverContent
          className="overflow-y-auto"
          lazyRender={() => (
            <RenderSelection
              queryKey={props.queryKey}
              queryFn={props.queryFn}
              showSearch={props.showSearch}
              renderOptions={props.renderOptions ?? defaultOptionRender}
              onChange={props.onSelect}
            />
          )}
        />
        {props.inputErrors}
      </Popover>
    </div>
  )
}

interface RenderSelection {
  queryKey: QueryKey
  showSearch?: boolean
  queryFn: QueryFunction<SelectOption[]>
  renderOptions: RenderOption
  onChange: (s: SelectOption) => void
}

function RenderSelection(props: RenderSelection) {
  const [searchTerm, setSearchTerm] = props.showSearch ? useState('') : [undefined, undefined]
  const { setOpen } = getContext(PopoverContext)

  const { isLoading, isError, error, data } = useQuery<SelectOption[]>({
    queryKey: searchTerm == null ? props.queryKey : [...props.queryKey, searchTerm],
    queryFn: props.queryFn,
  })

  function onSelect(value: SelectOption) {
    setOpen(false)
    props.onChange(value)
    setSearchTerm?.('')
  }

  return (
    <div>
      {props.showSearch && (
        <div className="flex items-center">
          <Search className="ml-2 size-5" />
          <input
            className="w-full bg-inherit px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            onChange={(e) => setSearchTerm!(e.target.value)}
            value={searchTerm}
          />
        </div>
      )}

      <Separator />
      {isLoading ? (
        <div className="flex h-36 w-full items-center justify-center">
          <Spinner />
        </div>
      ) : isError ? (
        renderError(error)
      ) : (
        props.renderOptions(data!, onSelect)
      )}
    </div>
  )
}

function renderError(error: Error) {
  const { message, description } = describeError(error)
  return (
    <div className="flex h-36 w-full items-center justify-center p-2">
      <AlertDanger title={message} description={description} />
    </div>
  )
}

type RenderOption = (options: SelectOption[], onChange: (e: SelectOption) => void) => React.ReactNode

export function defaultOptionRender(options: SelectOption[], onChange: (e: SelectOption) => void) {
  return options.map((opt, index) => <SelectOption key={index} onSelect={onChange} option={opt} />)
}

interface SelectOptionProps {
  option: SelectOption
  renderSelected?: boolean
  onSelect?: (value: SelectOption) => void
}

const selectOptionClass = 'flex cursor-pointer items-center text-sm'
const selectOptionClassV2 = selectOptionClass + ' p-2 hover:bg-gray-100'

export function SelectOption({ onSelect, option, renderSelected = false }: SelectOptionProps) {
  return (
    <div onClick={() => onSelect?.(option)} className={renderSelected ? selectOptionClass : selectOptionClassV2}>
      <span className="ml-2 line-clamp-1 text-gray-950">{option.label}</span>
    </div>
  )
}
