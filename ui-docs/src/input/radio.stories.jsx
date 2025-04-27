// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useState } from 'react'
import { Radio, RadioBtn, RadioGroup } from 'ui/inputs/radio'

export default {
  title: 'Input/Radio',
  component: Radio,
  subcomponents: { RadioGroup },
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export const RadioOptionsDemo = {
  render: (_) => (
    <RadioGroup defaultValue="comfortable" className="grid gap-2">
      <Radio name="test" value="default" children="Default" className="flex items-center gap-x-2" />
      <Radio name="test" value="comfortable" children="Comfortable" className="flex items-center gap-x-2" />
      <Radio name="test" value="compact" children="Compact" className="flex items-center gap-x-2" />
    </RadioGroup>
  ),
  args: {},
}

export const RadioCustomDemo = {
  render: (_) => {
    const plans = [
      { id: 1, name: 'Startup', ram: '12GB', cpus: '6 CPUs', disk: '256GB SSD disk' },
      { id: 2, name: 'Business', ram: '16GB', cpus: '8 CPUs', disk: '512GB SSD disk' },
      { id: 3, name: 'Enterprise', ram: '32GB', cpus: '12 CPUs', disk: '1TB SSD disk' },
    ]
    const [selected, setSelected] = useState(plans[0].id)

    return (
      <div className="mx-auto w-full px-4">
        <RadioGroup by="name" value={selected} onChange={setSelected} className="flex flex-col gap-2">
          {plans.map((plan) => (
            <RadioBtn
              key={plan.name}
              value={plan.id}
              name="specs"
              className="bg-gray-50 px-5 py-4 text-gray-950 shadow-md">
              <div className="flex w-full items-center justify-between">
                <div className="text-sm/6">
                  <p className="font-semibold">{plan.name}</p>
                  <div className="flex gap-2">
                    <div>{plan.ram}</div>
                    <div aria-hidden="true">&middot;</div>
                    <div>{plan.cpus}</div>
                    <div aria-hidden="true">&middot;</div>
                    <div>{plan.disk}</div>
                  </div>
                </div>
              </div>
            </RadioBtn>
          ))}
        </RadioGroup>
      </div>
    )
  },
  args: {},
}
