// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useEffect, useRef } from 'react'
import { Path, useWatch } from 'react-hook-form'
import { DisallowNever } from 'ui/utils'
import { getFormContext } from '../form'
export { useForm } from 'react-hook-form'

interface DFieldProps<T, K = Path<T>> {
  fieldNames: K[]
  watch: [K[], (...args: T[keyof T][]) => boolean]
  render: () => React.ReactNode
}

// Utility component to easily work with react-hook-form, helps to
// show optional input based on the value of other fields values
// Example: Only show company name, if account type has company value

export function DependentField<T>({ fieldNames, watch, render }: DFieldProps<DisallowNever<T>>) {
  const {
    formHook: { control, unregister },
  } = getFormContext()
  const watchedValue = useWatch({ control, name: watch[0] as string[] })
  const shouldShow = watch[1](...watchedValue)
  const unregistered = useRef<boolean>()

  useEffect(() => {
    if (!shouldShow && !unregistered.current) {
      unregistered.current = true
      // keepDefaultValue is required to be true, when a form is reset (case: when cancelled while editing prefilled form)
      unregister(fieldNames, { keepDefaultValue: true })
    } else {
      unregistered.current = false
    }
    // Don't use fieldNames as dependency, will cause infinite callback of useEffect
  }, [shouldShow])

  return shouldShow ? render() : null
}
