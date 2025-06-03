// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { EnvVariableInput } from 'app/components/env-vars/env-variable-input'
import { EnvInput } from 'app/components/env-vars/schema'
import { registerFunc } from 'core/form'
import { UseFormReturn } from 'ui/form'
import { Checkbox } from 'ui/inputs/checkbox'
import { InputError } from 'ui/inputs/error'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { envDetail, EnvDetail } from './schema'

interface Props {
  isEditing: boolean
  isNew: boolean
  formHook: UseFormReturn<EnvDetail>
}

export function ManageEnvVariables({ isEditing, isNew, formHook }: Props) {
  const register = registerFunc(formHook.register, envDetail)
  const readOnly = !isEditing && !isNew

  return (
    <>
      <div className="grid grid-cols-4 items-end gap-4">
        <Input
          id="env-name"
          label="Environment Name"
          {...register('name')}
          placeholder="e.g. production, staging"
          readOnly={readOnly}
          wrapClass="col-span-3"
        />

        <Label className="col-span-1 flex justify-center rounded-md p-3">
          <Checkbox {...register('isProd')} disabled={readOnly} />
          <p className="mx-2 flex items-center font-medium">Is Production</p>
          <InputError name={'isProd'} />
        </Label>
      </div>

      <EnvVariableInput formHook={formHook as unknown as UseFormReturn<EnvInput>} isEditing={isEditing} isNew={isNew} />
    </>
  )
}
