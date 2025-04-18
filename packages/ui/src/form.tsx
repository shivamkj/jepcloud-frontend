// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { createContext, useContext } from 'react'
import { FieldValues, Path, UseFormRegister, UseFormReturn } from 'react-hook-form'
import { Button, ButtonProps } from './core/button'

// eslint-disable-next-line
import type { ObjectSchema, SchemaType } from 'core/form/schema-types'

export * from 'react-hook-form'

interface FormContextData {
  formHook: UseFormReturn
  schema: ObjectSchema<any>
}

export const FormContext = createContext<FormContextData | null>(null)

export function getFormContext() {
  return useContext(FormContext)
}

export function registerFunc<T extends FieldValues>(originalRegister: UseFormRegister<T>, schema: ObjectSchema<any>) {
  return function (key: Path<T>) {
    return originalRegister(key, getNestedSchema(key, schema))
  }
}

export function getNestedSchema(key: string, objSchema: ObjectSchema<any>): SchemaType {
  if (!key.includes('.')) return objSchema.shape[key] as SchemaType
  const keys = key.split('.')
  let schemaType = objSchema
  for (const element of keys) {
    schemaType = schemaType.shape[element]
  }
  return schemaType
}

export function SubmitButton({ ...props }: ButtonProps) {
  const {
    formHook: {
      formState: { isSubmitSuccessful, isSubmitting },
    },
  } = getFormContext()!

  return <Button {...props} type="submit" loading={isSubmitting} disabled={isSubmitSuccessful} />
}
