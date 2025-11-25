// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Check } from 'fe/icons/lucide-react'
import { clsx } from 'fe/ui/utils'
import { Instance } from '.'

interface InstanceTypeCardProps {
  instance: Instance
  isSelected: boolean
}

export function InstanceTypeCard({ instance, isSelected }: InstanceTypeCardProps) {
  return (
    <div
      className={clsx(
        'relative h-full rounded-lg border p-3',
        isSelected ? 'border-primary-800 bg-gray-10' : 'border-gray-200 hover:border-gray-300'
      )}>
      {isSelected && (
        <div className="absolute right-2 top-2">
          <Check className="text-primary-800 size-4" />
        </div>
      )}

      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-900">{instance.type}</h3>
          <div className="mt-1 space-y-0.5 text-xs text-gray-800">
            <div className="flex justify-between gap-2">
              <span>CPU: {instance.cpu} vCPU</span>
              <span className="text-gray-300">|</span>
              <span>RAM: {instance.memory} GB</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-gray-100 pt-2">
        <div className="text-xs text-gray-800">${instance.price.toFixed(2)}/hr</div>
        <div className="text-xs text-gray-900">~${(instance.price * 720).toFixed(2)}/mo</div>
      </div>
    </div>
  )
}
