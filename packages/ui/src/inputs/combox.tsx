// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { size } from '@floating-ui/react'
import { Search } from 'icons/lucide-react'
import { RrCaretDown } from 'icons/rr/fi-rr-caret-down'
import { useCallback, useEffect, useState } from 'react'
import { Popover, PopoverContent, PopoverContext, PopoverTrigger } from 'ui/interactive/popover'
import { clsx, getContext } from 'ui/utils'
import { Separator } from 'ui/utils/separator'
import { Label } from './label'

type SelectedValue = number | string

export interface ComboOption {
  value: SelectedValue
  label: string
  icon?: React.JSX.Element
}

interface ComboboxProps {
  label?: string
  placeholder?: string
  disabled?: boolean
  triggerClass?: string
  wrapClass?: string
  maxHeight?: string
  getSuggestions: (searchTerm: string) => Promise<ComboOption[]> | ComboOption[]
  renderOptions: RenderOption
}

export function Combobox({
  getSuggestions,
  label,
  placeholder,
  triggerClass,
  wrapClass,
  maxHeight,
  renderOptions,
}: ComboboxProps) {
  const [selected, setSelected] = useState<ComboOption | undefined>(undefined)

  return (
    <div className={wrapClass}>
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
            'outline-focus-select group flex w-full cursor-pointer items-center justify-between rounded border pr-2 disabled:cursor-not-allowed disabled:opacity-50',
            triggerClass
          )}>
          <div className="flex items-center p-2 text-sm">
            <span className="text-gray-700">
              {selected == null ? (placeholder ?? 'Select Please') : <ComboOption option={selected} renderSelected />}
            </span>
          </div>
          <RrCaretDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
        </PopoverTrigger>
        <RenderSelection getSuggestions={getSuggestions} renderOptions={renderOptions} setSelected={setSelected} />
      </Popover>
    </div>
  )
}

const debounceTime = 500

interface RenderSelection {
  getSuggestions: (searchTerm: string) => Promise<ComboOption[]> | ComboOption[]
  renderOptions: RenderOption
  setSelected: (s: ComboOption) => void
}

function RenderSelection({ getSuggestions, renderOptions, setSelected }: RenderSelection) {
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [options, setOptions] = useState<ComboOption[]>([])

  const { setOpen } = getContext(PopoverContext)

  const debouncedSearch = useCallback(
    debounce(async (term: string) => {
      setIsLoading(true)
      try {
        const result = await getSuggestions(term)
        setOptions(result)
      } finally {
        setIsLoading(false)
      }
    }, debounceTime),
    []
  )

  useEffect(() => {
    debouncedSearch(searchTerm)
    return () => debouncedSearch.cancel()
  }, [searchTerm, debouncedSearch])

  function onSelect(value: ComboOption) {
    setOpen(false)
    setSelected(value)
    setSearchTerm('')
  }

  return (
    <PopoverContent className="overflow-y-auto">
      <div>
        <div className="flex items-center">
          <Search className="ml-2 size-5" />
          <input
            className="w-full bg-inherit px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
        </div>
        <Separator />
        {isLoading ? (
          <div className="p-2 text-center text-sm text-gray-500">Loading...</div>
        ) : (
          renderOptions(options, onSelect)
        )}
      </div>
    </PopoverContent>
  )
}

function debounce<T extends (...args: any[]) => any>(func: T, wait: number) {
  let timeout: NodeJS.Timeout
  function debounced(...args: Parameters<T>) {
    clearTimeout(timeout)
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    timeout = setTimeout(() => func(...args), wait)
  }
  debounced.cancel = () => clearTimeout(timeout)
  return debounced
}

type RenderOption = (options: ComboOption[], onChange: (e: ComboOption) => void) => React.ReactNode

export function defaultComboRender(options: ComboOption[], onChange: (e: ComboOption) => void) {
  return options.map((opt, index) => <ComboOption key={index} onSelect={onChange} option={opt} />)
}

interface ComboOptionProps {
  option: ComboOption
  renderSelected?: boolean
  onSelect?: (value: ComboOption) => void
}

const selectOptionClass = 'flex cursor-pointer items-center text-sm'
const selectOptionClassV2 = selectOptionClass + ' p-2 hover:bg-gray-100'

export function ComboOption({ onSelect, option, renderSelected = false }: ComboOptionProps) {
  return (
    <div onClick={() => onSelect?.(option)} className={renderSelected ? selectOptionClass : selectOptionClassV2}>
      {option.icon && option.icon}
      <span className="ml-2 line-clamp-1 text-gray-950">{option.label}</span>
    </div>
  )
}
