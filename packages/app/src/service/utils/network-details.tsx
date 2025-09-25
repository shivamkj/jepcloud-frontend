// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { LbList } from 'app/lb/utils/query'
import { DomainList } from 'app/settings/domains/utils/query'
import { proxyType } from 'app/shared/enums'
import { getLBList, getSelectDomain } from 'app/shared/query-func'
import { lbList, selectDomain } from 'app/shared/query-keys'
import { AsyncSelect } from 'core/components/async-select'
import { UseFormRegister } from 'ui/form'
import { DependentField } from 'ui/inputs/dependent-field'
import { Input } from 'ui/inputs/input'
import { Select } from 'ui/inputs/select'
import { SwitchBoxed } from 'ui/inputs/switch'
import { Service } from './create-service'
import { proxyOptions } from './options'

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
        fieldNames={[`network.${index}.proxy`, `network.${index}.subDomain`, `network.${index}.path`]}
        render={() => (
          <>
            <TwoColumn>
              <Select<Service>
                label="Proxy Via:"
                rules={{ required: true }}
                name={`network.${index}.proxy`}
                options={proxyOptions}
              />
              <DependentField<Service>
                watch={[[`network.${index}.proxy`], (proxy) => proxy == proxyType.loadBalancer]}
                fieldNames={[`network.${index}.loadBalancer`]}
                render={() => (
                  <AsyncSelect<Service, LbList[]>
                    label="Select LoadBalancer"
                    name={`network.${index}.loadBalancer`}
                    rules={{ required: true }}
                    queryOptions={{ queryKey: lbList(), queryFn: getLBList }}
                    optionsMapper={(e) => e.map((e) => ({ label: e.name, value: e.id }))}
                  />
                )}
              />
              <DependentField<Service>
                watch={[[`network.${index}.proxy`], (proxy) => proxy == proxyType.host]}
                fieldNames={[`network.${index}.domain`]}
                render={() => (
                  <AsyncSelect<Service, DomainList[]>
                    label="Select domain"
                    name={`network.${index}.domain`}
                    queryOptions={{ queryKey: selectDomain(), queryFn: getSelectDomain }}
                    optionsMapper={(e) => e.map((e) => ({ label: e.name, value: e.id }))}
                  />
                )}
              />
            </TwoColumn>

            <TwoColumn>
              <Input label="Subdomain Name" {...register(`network.${index}.subDomain`)} />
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
