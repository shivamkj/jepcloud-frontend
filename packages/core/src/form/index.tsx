// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { describeError } from 'core/utils'
import { FieldValues, FormContext, SubmitHandler, UseFormReturn } from 'ui/form'
import { ObjectSchema } from 'ui/form-schema/types'
import { AlertDanger } from 'ui/notify/alert'
import { withRetry } from '../retry'

export { getFormContext, registerFunc, SubmitButton, useFieldArray, useForm } from 'ui/form'
export type { UseFormReturn } from 'ui/form'
export { s } from 'ui/form-schema/builder'
export type { InferType } from 'ui/form-schema/types'

interface FormProps<T extends FieldValues> {
  children: React.ReactNode
  className?: string
  handleSubmit: SubmitHandler<T>
  hooks: UseFormReturn<T>
  schema: ObjectSchema<any>
}

export function Form<T extends FieldValues>({
  hooks,
  children,
  className,
  handleSubmit,
  schema,
  ...props
}: FormProps<T>) {
  async function submitHandler(data: T, event?: React.BaseSyntheticEvent) {
    try {
      await withRetry(handleSubmit, data, event)
    } catch (error) {
      const { message, description } = describeError(error)
      hooks.setError('root', { message: message, type: description })
    }
  }

  const rootError = hooks.formState.errors.root

  return (
    <FormContext.Provider value={{ formHook: hooks as UseFormReturn, schema }}>
      {rootError && <AlertDanger title={rootError.message!} description={rootError.type as string} className="mb-4" />}

      <form {...props} onSubmit={hooks.handleSubmit(submitHandler)}>
        <fieldset disabled={hooks.formState.isSubmitting || hooks.formState.isSubmitSuccessful} className={className}>
          {children}
        </fieldset>
      </form>
    </FormContext.Provider>
  )
}
