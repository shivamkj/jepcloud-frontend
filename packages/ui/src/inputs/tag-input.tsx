// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Plus, X } from 'icons/lucide-react'
import React, { KeyboardEvent, useCallback, useRef, useState } from 'react'
import { Button } from 'ui/basic/button'
import { clsx, clsxJoin } from 'ui/utils'

interface TagInputProps extends UseTagInputProps {
  placeholder?: string
  label?: string
  error?: string
  className?: string
  disabled?: boolean
  addOnBlur?: boolean
  separators?: string[]
}

export function TagInput({
  placeholder = 'Enter value and press Enter',
  label,
  error,
  className,
  disabled = false,
  addOnBlur = true,
  separators = [',', ';'],
  ...hookProps
}: TagInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const { tags, inputValue, setInputValue, addTag, removeTag } = useTagInput(hookProps)

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === 'Tab') {
      e.preventDefault()
      if (addTag(inputValue)) setInputValue('')
    } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
      removeTag(tags[tags.length - 1])
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    const lastChar = value[value.length - 1]

    if (separators.includes(lastChar)) {
      const tagValue = value.slice(0, -1)
      if (addTag(tagValue)) setInputValue('')
    } else {
      setInputValue(value)
    }
  }

  function handleBlur() {
    if (addOnBlur && inputValue.trim() && addTag(inputValue)) {
      setInputValue('')
    }
  }

  function handleAddClick() {
    if (addTag(inputValue)) {
      setInputValue('')
      inputRef.current?.focus()
    }
  }

  return (
    <div className={clsx('space-y-2', className)}>
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}

      <div
        className={clsxJoin(
          'border-input bg-background min-h-[42px] w-full rounded-md border p-2 text-sm focus-within:ring-2',
          error && 'border-red-500 focus-within:ring-red-500',
          disabled && 'cursor-not-allowed opacity-50'
        )}>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag, index) => (
            <Tag key={`${tag}-${index}`} onRemove={() => removeTag(tag)} variant={error ? 'error' : 'default'}>
              {tag}
            </Tag>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            placeholder={tags.length === 0 ? placeholder : 'Add another...'}
            disabled={disabled}
            className="w-full bg-inherit px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
          />

          {inputValue && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleAddClick}
              disabled={disabled}
              className="size-6 shrink-0 p-0">
              <Plus className="size-3" />
            </Button>
          )}
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {hookProps.maxTags && (
        <p className="text-xs text-gray-500">
          {tags.length}/{hookProps.maxTags} tags
        </p>
      )}
    </div>
  )
}

interface TagProps {
  children: React.ReactNode
  onRemove?: () => void
  variant?: 'default' | 'success' | 'warning' | 'error'
  className?: string
}

const tagVariants = {
  default: 'bg-blue-100 text-blue-800 border-blue-200',
  success: 'bg-green-100 text-green-800 border-green-200',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  error: 'bg-red-100 text-red-800 border-red-200'
}

function Tag({ children, onRemove, variant = 'default', className }: TagProps) {
  return (
    <span
      className={clsx(
        `inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${tagVariants[variant]}`,
        className
      )}>
      <span className="max-w-[120px] truncate">{children}</span>
      {onRemove && (
        <Button variant="ghost" size="icon" className="size-4 rounded-full p-0 hover:bg-black/10" onClick={onRemove}>
          <X className="size-3" />
        </Button>
      )}
    </span>
  )
}

interface UseTagInputProps {
  initialTags?: string[]
  onTagsChange?: (tags: string[]) => void
  validator?: (tag: string) => boolean
  maxTags?: number
}

function useTagInput({ initialTags = [], onTagsChange, validator, maxTags }: UseTagInputProps = {}) {
  const [tags, setTags] = useState<string[]>(initialTags)
  const [inputValue, setInputValue] = useState('')

  const addTag = useCallback(
    (tag: string) => {
      const trimmedTag = tag.trim()

      if (!trimmedTag) return false
      if (tags.includes(trimmedTag)) return false
      if (validator && !validator(trimmedTag)) return false
      if (maxTags && tags.length >= maxTags) return false

      const newTags = [...tags, trimmedTag]
      setTags(newTags)
      onTagsChange?.(newTags)
      return true
    },
    [tags, validator, maxTags, onTagsChange]
  )

  const removeTag = useCallback(
    (tagToRemove: string) => {
      const newTags = tags.filter((tag) => tag !== tagToRemove)
      setTags(newTags)
      onTagsChange?.(newTags)
    },
    [tags, onTagsChange]
  )

  const clearTags = useCallback(() => {
    setTags([])
    onTagsChange?.([])
  }, [onTagsChange])

  return { tags, inputValue, setInputValue, addTag, removeTag, clearTags }
}
