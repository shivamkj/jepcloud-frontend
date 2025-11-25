// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { LbList } from 'app/lb/utils/types'
import { getLBList } from 'app/shared/query-func'
import { lbList } from 'app/shared/query-keys'
import { AsyncSelect } from 'fe/core/components/async-select'
import { UseFormRegister } from 'fe/ui/form'
import { DependentField } from 'fe/ui/inputs/dependent-field'
import { Input } from 'fe/ui/inputs/input'
import { SwitchBoxed } from 'fe/ui/inputs/switch'
import { Service } from './create-service'

export function NetworkingDetails({ index, register }: { index: number; register: UseFormRegister<Service> }) {
  return (
    <>
      <ThreeColumn>
        <SwitchBoxed {...register(`network.${index}.isPublic`)} />
        <Input
          label="Port Number"
          {...register(`network.${index}.containerPort`, {
            min: 1,
            max: 65535,
            valueAsNumber: true,
            validate: (num?: number) => Number.isNaN(num) || (!isNaN(num!) && num! >= 1 && num! <= 65535)
          })}
        />
        <Input label="Health Check Path" {...register(`network.${index}.healthPath`)} />
      </ThreeColumn>

      <DependentField<Service>
        // @ts-expect-error
        watch={[[`network.${index}.isPublic`], (isPublic) => isPublic == true]}
        fieldNames={[`network.${index}.subDomain`, `network.${index}.path`]}
        render={() => (
          <>
            <TwoColumn>
              <AsyncSelect<Service, LbList[]>
                label="Select LoadBalancer"
                name={`network.${index}.loadBalancer`}
                rules={{ required: true }}
                queryOptions={{ queryKey: lbList(), queryFn: getLBList }}
                optionsMapper={(e) => e.map((e) => ({ label: e.name, value: e.id }))}
              />
              <Input label="Subdomain Name" {...register(`network.${index}.subDomain`)} />
            </TwoColumn>

            <TwoColumn>
              <Input label="Url Path" {...register(`network.${index}.path`)} />
            </TwoColumn>
          </>
        )}
      />
    </>
  )
}

export function TwoColumn({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-4">{children}</div>
}

export function ThreeColumn({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-3 gap-4">{children}</div>
}
