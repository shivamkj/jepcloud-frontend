// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseQueryResult } from '@tanstack/react-query'
import { describeError } from 'core/utils'
import { Path } from 'ui/form'
import { BaseSelectProps, Select, SelectOption } from 'ui/inputs/select'
import { AlertDanger } from 'ui/notify/alert'
import { Spinner } from 'ui/notify/spinner'
import { DisallowNever } from 'ui/utils'

export interface SelectAsyncProps<T> extends BaseSelectProps {
  name: Path<T>
  options: UseQueryResult<SelectOption[]>
  deps?: React.DependencyList
}

export function SelectAsync<T>({ name, options, ...props }: SelectAsyncProps<DisallowNever<T>>) {
  const { data, isFetching, isError, error } = options

  return (
    <Select
      {...props}
      name={name}
      options={data!}
      renderOption={(options, onChange) => {
        if (isFetching)
          return (
            <div className="flex h-36 w-full items-center justify-center">
              <Spinner />
            </div>
          )

        if (isError) {
          const { message, description } = describeError(error)
          return (
            <div className="flex h-36 w-full items-center justify-center p-2">
              <AlertDanger title={message} description={description} />
            </div>
          )
        }

        return options.map((opt, index) => <SelectOption key={index} onSelect={onChange} option={opt} />)
      }}
    />
  )
}
