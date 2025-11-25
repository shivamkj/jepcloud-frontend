// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { countryFlags } from 'app/shared/data/icon-mappings'
import { Aws } from 'fe/icons/custom/brands/aws'
import { DigitalOcean } from 'fe/icons/custom/brands/digital-ocean'
import { GoogleCloud } from 'fe/icons/custom/brands/google-cloud'
import { RrBackUp } from 'fe/icons/rr/fi-rr-back-up'
import { RrComputer } from 'fe/icons/rr/fi-rr-computer'
import { RrItComputer } from 'fe/icons/rr/fi-rr-it-computer'
import { RrMemory } from 'fe/icons/rr/fi-rr-memory'
import { RrTrash } from 'fe/icons/rr/fi-rr-trash'
import { Button } from 'fe/ui/basic/button'
import { BtnGroupSingle, ButtonGroup } from 'fe/ui/basic/button-group'
import { SectionCard } from 'fe/ui/basic/card'
import { Input } from 'fe/ui/inputs/input'
import { Label } from 'fe/ui/inputs/label'
import { QuantityInput } from 'fe/ui/inputs/quantity-input'
import { RadioBtn, RadioCheckBox, RadioGroup } from 'fe/ui/inputs/radio'
import { SelectOption, SelectRaw } from 'fe/ui/inputs/select'
import { Switch } from 'fe/ui/inputs/switch'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from 'fe/ui/interactive/collapsible'
import { clsx } from 'fe/ui/utils'

interface RegionsType extends SelectOption {
  countryCode: string
}

function getRegions() {
  const allRegions: RegionsType[] = [
    { value: 1, label: 'New York', icon: undefined, countryCode: 'US' },
    { value: 2, label: 'San Francisco', icon: undefined, countryCode: 'US' },
    { value: 3, label: 'Amsterdam', icon: undefined, countryCode: 'NL' },
    { value: 4, label: 'Singapore', icon: undefined, countryCode: 'SG' },
    { value: 5, label: 'London', icon: undefined, countryCode: 'GB' },
    { value: 6, label: 'Frankfurt', icon: undefined, countryCode: 'DE' },
    { value: 7, label: 'Toronto', icon: undefined, countryCode: 'CA' },
    { value: 8, label: 'Bangalore', icon: undefined, countryCode: 'IN' },
    { value: 9, label: 'Sydney', icon: undefined, countryCode: 'AU' }
  ]

  for (const region of allRegions) {
    const Flag = countryFlags[region.countryCode]
    region.icon = <Flag className="mr-2 h-5 w-7 rounded-sm" />
  }

  return allRegions
}

const allDatacenters = [
  { value: 1, label: 'Datacenter 1 - SF01' },
  { value: 2, label: 'Datacenter 2 - SF02' },
  { value: 3, label: 'Datacenter 3 - SF03' }
]

const allServers = [
  { value: 1, label: 'Regular' },
  { value: 2, label: 'Premium Intel' },
  { value: 3, label: 'Premium AMD' }
]

const allOs = [
  { value: 1, label: 'Ubuntu 22.04 LTS' },
  { value: 2, label: 'Ubuntu 24.04 LTS' }
]

export default function NewServer() {
  return (
    <div>
      <div className="mb-4 flex justify-between">
        <h3 className="text-2xl text-gray-950">Provision New Server</h3>
        <Button>Save Config</Button>
      </div>
      <SectionCard title="Cloud Provider">
        <RadioGroup className="grid grid-cols-3 gap-2">
          <RadioBtn value={1} name="clouds">
            <Aws className="size-10" /> AWS
          </RadioBtn>
          <RadioBtn value={2} name="clouds">
            <DigitalOcean className="size-10" /> Digital Ocean
          </RadioBtn>
          <RadioBtn value={3} name="clouds">
            <GoogleCloud className="size-10" /> Google Cloud
          </RadioBtn>
        </RadioGroup>
      </SectionCard>
      <SectionCard title="Details">
        <Input id="config-name" label="Config Name" wrapClass="mb-2" />
        <div className="flex gap-4">
          <SelectRaw label="Region:" options={getRegions()} wrapClass="w-1/2" />
          <SelectRaw label="Datacenter:" options={allDatacenters} wrapClass="w-1/2" />
        </div>
      </SectionCard>
      <SectionCard title="Select Instance">
        <ButtonGroup className="mb-3 w-full">
          <InstanceCategory name="General Purpose" Icon={RrComputer} first />
          <InstanceCategory name="Compute Optimized" Icon={RrItComputer} />
          <InstanceCategory name="Memory Optimized" Icon={RrMemory} selected />
          <InstanceCategory name="Storage Optimized" Icon={RrBackUp} last />
        </ButtonGroup>
        <div className="mb-4 flex gap-4">
          <SelectRaw options={allServers} label="Server Type:" wrapClass="w-2/3" />
          <SelectRaw label="OS:" options={allOs} wrapClass="w-1/3" />
        </div>
        <ul className="flex flex-wrap gap-2">
          <ServerSpecs />
          <ServerSpecs selected />
          <ServerSpecs />
          <ServerSpecs />
          <ServerSpecs />
          <ServerSpecs />
        </ul>
      </SectionCard>
      <SectionCard title="Storage" bodyClass="flex flex-col gap-2">
        <StorageOption />
        <StorageOption />
        <Button variant="outline">Add Volume</Button>
      </SectionCard>
      <SectionCard title="Networking">
        <div className="mb-3 flex items-end gap-4">
          <SelectRaw label="VPC:" options={allDatacenters} wrapClass="w-1/2" />
          <div className="w-1/2">
            <Label className="mb-1.5 block">Visibility:</Label>
            <RadioGroup className="flex flex-row gap-2">
              <RadioCheckBox value="option1" className="w-1/2" name="example" label="Public" />
              <RadioCheckBox value="option2" className="w-1/2" name="example" label="Private" />
            </RadioGroup>
          </div>
        </div>
        <SelectRaw label="Firewall:" options={allDatacenters} />
      </SectionCard>
    </div>
  )
}

function InstanceCategory({ Icon, name, ...props }: any) {
  return (
    <BtnGroupSingle className="grow justify-center py-6" {...props}>
      <Icon className="me-2 size-4" />
      <span className="text-lg">{name}</span>
    </BtnGroupSingle>
  )
}

function ServerSpecs({ selected }: { selected?: boolean }) {
  return (
    <li
      className={clsx(
        'mb-1.5 inline-block w-44 cursor-pointer items-start rounded border text-center text-gray-800 hover:bg-gray-100',
        selected ? 'border-primary-600 border-2 border-solid' : undefined
      )}>
      <div className="py-4 text-sm text-gray-800">
        <strong>2 GB</strong>/ <strong>2</strong> AMD CPUs <br />
        60 GB NVMe SSDs <br />
        3 TB transfer <br />
      </div>
    </li>
  )
}

function StorageOption() {
  return (
    <Collapsible className="w-full rounded border p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Label className="mb-2">Size (GB):</Label>
          <QuantityInput />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RrTrash className="mr-1 size-4 text-red-600" /> Remove
          </Button>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm">
              Advanced
            </Button>
          </CollapsibleTrigger>
        </div>
      </div>
      <CollapsibleContent>
        <div className="mt-3 flex gap-6">
          <div className="flex flex-col gap-3">
            <Label className="mb-2">Encrypted</Label>
            <Switch onChange={(v) => console.log(v)} />
          </div>
          <div>
            <Label className="mb-2">Volume Type</Label>
            <SelectRaw options={allOs} />
          </div>
          <div>
            <Label className="mb-2">IOPS:</Label>
            <QuantityInput />
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
