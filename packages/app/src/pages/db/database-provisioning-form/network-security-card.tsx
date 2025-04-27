// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseFormReturn } from 'core/form'
import { Dispatch, SetStateAction } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { CardContent, SectionCard } from 'ui/core/card'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { Separator } from 'ui/utils/separator'
import { DBFormValues } from './constants'

interface NetworkSecurityCardProps {
  formMethods: UseFormReturn<DBFormValues>
  readOnly: boolean
  newIpAddress: string
  setNewIpAddress: Dispatch<SetStateAction<string>>
  newTag: { key: string; value: string }
  setNewTag: Dispatch<SetStateAction<{ key: string; value: string }>>
}

export function NetworkSecurityCard({
  formMethods,
  readOnly,
  newIpAddress,
  setNewIpAddress,
  newTag,
  setNewTag,
}: NetworkSecurityCardProps) {
  const { setValue, watch } = formMethods
  const ipAllowlist = watch('ipAllowlist')
  const tags = watch('tags')

  function addIpAddress() {
    if (newIpAddress && !ipAllowlist.includes(newIpAddress)) {
      setValue('ipAllowlist', [...ipAllowlist, newIpAddress])
      setNewIpAddress('')
    }
  }

  function removeIpAddress(ip: string) {
    setValue(
      'ipAllowlist',
      ipAllowlist.filter((item) => item !== ip)
    )
  }

  function addTag() {
    if (newTag.key && newTag.value) {
      setValue('tags', [...tags, newTag])
      setNewTag({ key: '', value: '' })
    }
  }

  function removeTag(index: number) {
    setValue(
      'tags',
      tags.filter((_, i) => i !== index)
    )
  }

  return (
    <SectionCard title="Network & Security" description="Configure network access and security settings">
      <CardContent className="space-y-6 pt-6">
        <div className="space-y-4">
          <Label>IP Allowlist</Label>
          <div className="flex space-x-2">
            <Input
              placeholder="Enter IP address (e.g. 192.168.1.1/32)"
              value={newIpAddress}
              onChange={(e) => setNewIpAddress(e.target.value)}
              disabled={readOnly}
            />
            <Button type="button" onClick={addIpAddress} disabled={readOnly} variant="outline">
              Add
            </Button>
          </div>

          <div className="mt-2 space-y-2">
            {ipAllowlist.length === 0 ? (
              <p className="text-sm text-gray-500">No IP addresses added yet</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {ipAllowlist.map((ip, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center gap-1">
                    {ip}
                    {!readOnly && (
                      <button
                        type="button"
                        onClick={() => removeIpAddress(ip)}
                        className="ml-1 text-gray-500 hover:text-gray-700">
                        ×
                      </button>
                    )}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <Separator className="my-4" />

        <div className="space-y-4">
          <Label>Tags</Label>
          {!readOnly && (
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Key"
                value={newTag.key}
                onChange={(e) => setNewTag({ ...newTag, key: e.target.value })}
              />
              <div className="flex space-x-2">
                <Input
                  placeholder="Value"
                  value={newTag.value}
                  onChange={(e) => setNewTag({ ...newTag, value: e.target.value })}
                />
                <Button type="button" onClick={addTag} variant="outline">
                  Add
                </Button>
              </div>
            </div>
          )}

          <div className="mt-2 space-y-2">
            {tags.length === 0 ? (
              <p className="text-sm text-gray-500">No tags added yet</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="flex items-center gap-1">
                    {tag.key}: {tag.value}
                    {!readOnly && (
                      <button
                        type="button"
                        onClick={() => removeTag(index)}
                        className="ml-1 text-gray-500 hover:text-gray-700">
                        ×
                      </button>
                    )}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </SectionCard>
  )
}
