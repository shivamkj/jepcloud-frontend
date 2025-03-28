// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { createContext, useContext } from 'react'
import { FieldValues, Path, UseFormRegister, UseFormReturn } from 'react-hook-form'
import { Button, ButtonProps } from './core/button'
import { FormSchema, SchemaType } from './inputs/schema'

export * from 'react-hook-form'

interface FormContextData {
  formHook: UseFormReturn
  schema: FormSchema
}

export const FormContext = createContext<FormContextData | null>(null)

export function getFormContext() {
  return useContext(FormContext)
}

export function registerFunc<T extends FieldValues>(originalRegister: UseFormRegister<T>, schema: FormSchema) {
  return function (key: Path<T>) {
    const option = key.includes('.') ? getNestedSchema(key, schema) : schema[key]
    return originalRegister(key, option)
  }
}

function getNestedSchema(key: string, schema: FormSchema): SchemaType {
  const keys = key.split('.')
  // @ts-expect-error
  return schema[keys[0]].schema[keys[1]] as SchemaType
}

export function SubmitButton({ ...props }: ButtonProps) {
  const {
    formHook: {
      formState: { isSubmitSuccessful, isSubmitting },
    },
  } = getFormContext()!

  return <Button {...props} type="submit" loading={isSubmitting} disabled={isSubmitSuccessful} />
}
