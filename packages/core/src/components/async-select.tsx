// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useQuery, UseQueryOptions, UseQueryResult } from '@tanstack/react-query'
import { describeError } from 'core/utils'
import { Search } from 'icons/lucide-react'
import { RrCaretDown } from 'icons/rr/fi-rr-caret-down'
import { useEffect, useRef, useState } from 'react'
import { size } from 'ui/floating-ui'
import { getFormContext, Path, RegisterOptions, useController } from 'ui/form'
import { InputError } from 'ui/inputs/error'
import { Label } from 'ui/inputs/label'
import { Popover, PopoverContent, PopoverTrigger } from 'ui/interactive/popover'
import { PopoverContext } from 'ui/interactive/popover-context'
import { AlertDanger } from 'ui/notify/alert'
import { Spinner } from 'ui/notify/spinner'
import { clsx, DisallowNever, getContext } from 'ui/utils'
import { Separator } from 'ui/utils/separator'

type SelectedValue = number | string

export interface SelectOption {
  value: SelectedValue
  label: string
}

interface BaseAsyncSelectProps<T> {
  queryOptions: UseQueryOptions<T>
  optionsMapper: (a: T) => SelectOption[]
  renderOptions?: RenderOption
  showSearch?: boolean
  label?: string
  placeholder?: string
  disabled?: boolean
  triggerClass?: string
  wrapClass?: string
  maxHeight?: string
  renderNoOption?: () => React.ReactNode
}

interface AsyncSelectProps<T, V> extends BaseAsyncSelectProps<V> {
  name: Path<T>
  deps?: React.DependencyList
  rules?: RegisterOptions
}

export function AsyncSelect<T, V>({ name, deps = [], rules, ...props }: AsyncSelectProps<DisallowNever<T>, V>) {
  const ctx = getFormContext()
  const {
    field: { onChange, value, ref, disabled }
  } = useController({
    name: name,
    control: ctx.hooks.control,
    rules: ctx.schema.shape[name] ?? rules,
    disabled: props.disabled
  })
  const firstRender = useRef<boolean>(true)

  // Use useEffect to reset the value when options change and current selected value isn't in options
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const selected = ctx.hooks.getValues(name)
    if (selected != null) ctx.hooks.resetField(name)
  }, deps)

  return (
    <AsyncSelectBase<V>
      {...props}
      selected={value}
      onSelect={onChange}
      inputRef={ref}
      disabled={disabled}
      inputErrors={<InputError name={name} />}
    />
  )
}

export function AsyncSelectRaw<T>(props: BaseAsyncSelectProps<T>) {
  const [selected, setSelected] = useState<SelectedValue | undefined>(undefined)

  return <AsyncSelectBase selected={selected} onSelect={setSelected} {...props} />
}

interface AsyncSelectBaseProps<T> extends BaseAsyncSelectProps<T> {
  selected: SelectedValue | undefined
  onSelect: (v: SelectedValue) => void
  inputRef?: React.ForwardedRef<HTMLInputElement>
  inputErrors?: React.ReactElement
}

function AsyncSelectBase<T>({ queryOptions, ...props }: AsyncSelectBaseProps<T>) {
  // opened only tracks if select options have ever been opened, not currently opened
  const [opened, setOpened] = useState(false)
  const [searchTerm, setSearchTerm] = props.showSearch ? useState('') : [undefined, undefined]

  const queryResult = useQuery<T>({
    ...queryOptions,
    enabled: opened,
    queryKey: searchTerm == null ? queryOptions.queryKey : [...queryOptions.queryKey, searchTerm]
  })

  const options = queryResult.data != null ? props.optionsMapper(queryResult.data) : null

  return (
    <div className={props.wrapClass}>
      <Popover
        placement="bottom-start"
        onOpenCallback={(_) => setOpened(true)}
        fallbackPlacements={['top-start']}
        middleware={[
          size({
            apply({ rects, elements }) {
              Object.assign(elements.floating.style, {
                maxHeight: props.maxHeight ?? '300px',
                minWidth: `${rects.reference.width}px`
              })
            },
            padding: 10
          })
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
                <SelectOptionComponent option={options!.find((e) => e.value == props.selected)!} renderSelected />
              )}
            </span>
          </div>
          <RrCaretDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
        </PopoverTrigger>
        <PopoverContent className="overflow-y-auto">
          <RenderSelection
            showSearch={props.showSearch}
            renderOptions={props.renderOptions ?? defaultOptionRender}
            onChange={props.onSelect}
            renderNoOption={props.renderNoOption}
            queryResult={queryResult}
            searchTerm={searchTerm}
            options={options}
            setSearchTerm={setSearchTerm}
          />
        </PopoverContent>
        {props.inputErrors}
      </Popover>
    </div>
  )
}

interface RenderSelection<T> {
  showSearch?: boolean
  renderOptions: RenderOption
  onChange: (s: SelectedValue) => void
  queryResult: UseQueryResult<T>
  options: SelectOption[] | null
  setSearchTerm: React.Dispatch<React.SetStateAction<string>> | undefined
  searchTerm: string | undefined
  renderNoOption?: () => React.ReactNode
}

function RenderSelection<T>(props: RenderSelection<T>) {
  const { setOpen } = getContext(PopoverContext)
  const { isLoading, isError, error } = props.queryResult

  function onSelect(option: SelectOption) {
    setOpen(false)
    props.onChange(option.value)
    props.setSearchTerm?.('')
  }

  return (
    <div>
      {props.showSearch && (
        <div className="flex items-center">
          <Search className="ml-2 size-5" />
          <input
            className="w-full bg-inherit px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            onChange={(e) => props.setSearchTerm!(e.target.value)}
            value={props.searchTerm}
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
      ) : props.options == null ? (
        props.renderNoOption != null ? (
          props.renderNoOption()!
        ) : (
          <div className="p-2 py-4 text-sm">No Options Found</div>
        )
      ) : (
        props.renderOptions(props.options, onSelect)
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

function defaultOptionRender(options: SelectOption[], onChange: (e: SelectOption) => void) {
  return options.map((opt, index) => <SelectOptionComponent key={index} onSelect={onChange} option={opt} />)
}

interface SelectOptionProps {
  option: SelectOption
  renderSelected?: boolean
  onSelect?: (value: SelectOption) => void
}

const selectOptionClass = 'flex cursor-pointer items-center text-sm'
const selectOptionClassV2 = selectOptionClass + ' p-2 hover:bg-gray-100'

export function SelectOptionComponent({ onSelect, option, renderSelected = false }: SelectOptionProps) {
  return (
    <div onClick={() => onSelect?.(option)} className={renderSelected ? selectOptionClass : selectOptionClassV2}>
      <span className="ml-2 line-clamp-1 text-gray-950">{option.label}</span>
    </div>
  )
}
