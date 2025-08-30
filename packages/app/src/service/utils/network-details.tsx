// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { LbList } from 'app/lb/utils/query'
import { DomainList } from 'app/settings/domains/utils/query'
import { proxyType } from 'app/shared/enums'
import { getLBList, getSelectDomain } from 'app/shared/query-func'
import { LBList, selectDomain } from 'app/shared/query-keys'
import { AsyncSelect } from 'core/components/async-select'
import { UseFormRegister } from 'ui/form'
import { DependentField } from 'ui/inputs/dependent-field'
import { Input } from 'ui/inputs/input'
import { Select } from 'ui/inputs/select'
import { Service } from './create-service'
import { proxyOptions } from './options'

// base react-form-rule, making field required
const req = { required: true }

export function NetworkingDetails({ index, register }: { index: number; register: UseFormRegister<Service> }) {
  return (
    <>
      <ThreeColumn>
        <Select<Service>
          label="Visibility:"
          name={`network.${index}.visible`}
          options={[
            { label: 'Public', value: 1 },
            { label: 'Private', value: 2 }
          ]}
        />
        {/* <TagInput<Service>
            label="Port Number"
            placeholder="Enter port numbers (3000, 8080, etc.)"
            name="port"
            validator={portValidator}
            maxTags={3}
          /> */}
        <Input
          label="Port Number"
          {...register(`network.${index}.port`, {
            required: true,
            min: 1,
            max: 65535,
            valueAsNumber: true,
            validate: (num: number) => !isNaN(num) && num >= 1 && num <= 65535
          })}
        />
        <Input label="Health Check Path" {...register(`network.${index}.healthPath`, req)} />
      </ThreeColumn>

      <DependentField<Service>
        watch={[[`network.${index}.visible`], (visible) => visible == 1]}
        fieldNames={[`network.${index}.proxy`, `network.${index}.subDomain`, `network.${index}.path`]}
        render={() => (
          <>
            <TwoColumn>
              <Select<Service> label="Proxy Via:" rules={req} name={`network.${index}.proxy`} options={proxyOptions} />
              <DependentField<Service>
                watch={[[`network.${index}.proxy`], (proxy) => proxy == proxyType.loadBalancer]}
                fieldNames={[`network.${index}.loadBalancer`]}
                render={() => (
                  <AsyncSelect<Service, LbList[]>
                    label="Select LoadBalancer"
                    name={`network.${index}.loadBalancer`}
                    rules={req}
                    queryOptions={{ queryKey: LBList(), queryFn: getLBList }}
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
              <Input label="Subdomain Name" {...register(`network.${index}.subDomain`, req)} />
              <Input label="Url Path" {...register(`network.${index}.path`, req)} />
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
