// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Check, Copy, ExternalLink } from 'fe/icons/lucide-react'
import { Button } from 'fe/ui/basic/button'
import { useState } from 'react'

interface UrlDisplayProps {
  label: string
  url: string
  isPublic?: boolean
}

export function UrlDisplay({ label, url, isPublic = false }: UrlDisplayProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</span>
      <div className="group flex items-center gap-2">
        <code className="flex-1 truncate rounded-md border border-gray-200 bg-gray-50 px-3 py-2 font-mono text-sm text-gray-700">
          {url}
        </code>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="opacity-0 transition-opacity group-hover:opacity-100">
          {copied ? <Check className="size-4 text-green-600" /> : <Copy className="size-4" />}
        </Button>
        {isPublic && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.open(url, '_blank')}
            className="opacity-0 transition-opacity group-hover:opacity-100">
            <ExternalLink className="size-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
