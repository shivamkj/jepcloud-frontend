// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useVirtualizer } from 'core/lib'
import { RrCircleXmark } from 'icons/rr/fi-rr-circle-xmark'
import { RrCopy } from 'icons/rr/fi-rr-copy'
import { RrDownload } from 'icons/rr/fi-rr-download'
import { RrTerminal } from 'icons/rr/fi-rr-terminal'
import { useRef, useState } from 'react'
import { Button } from 'ui/core/button'
import { clsx } from 'ui/utils'

export type LogLevel = 'info' | 'error' | 'warn'

export interface LogLine {
  id: string
  timestamp: string
  level: LogLevel
  message: string
}

interface LogViewerProps {
  logs: LogLine[]
  isLoading?: boolean
  onClear?: () => void
  onDownload?: () => void
}

export function LogViewer({ logs, isLoading = false, onClear, onDownload }: LogViewerProps) {
  const parentRef = useRef<HTMLDivElement>(null)
  const [_, setAutoScroll] = useState(true)

  const rowVirtualizer = useVirtualizer({
    count: logs.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 24,
    overscan: 5,
  })

  function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    const { scrollHeight, scrollTop, clientHeight } = e.currentTarget
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 50
    setAutoScroll(isAtBottom)
  }

  function copyLogs() {
    const logText = logs.map((log) => `${log.timestamp} [${log.level}] ${log.message}`).join('\n')
    void navigator.clipboard.writeText(logText)
  }

  return (
    <div className="foreground flex h-96 flex-col rounded-lg border text-gray-950">
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-2">
        <div className="flex items-center gap-2">
          <RrTerminal className="size-4" />
          <h2 className="text-sm font-medium">Logs</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={copyLogs} className="text-gray-800">
            <RrCopy className="size-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={onDownload} className="text-gray-800">
            <RrDownload className="size-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={onClear} className="text-gray-800">
            <RrCircleXmark className="size-4" />
          </Button>
        </div>
      </div>

      <div ref={parentRef} onScroll={handleScroll} className="flex-1 overflow-auto font-mono text-sm">
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}>
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const log = logs[virtualRow.index]
            return (
              <div
                key={log.id}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: `${virtualRow.size}px`,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
                className={clsx(
                  'whitespace-nowrap px-4 py-1',
                  log.level === 'error' && 'text-red-400',
                  log.level === 'warn' && 'text-yellow-400'
                )}>
                <span className="text-gray-500">{log.timestamp}</span>
                <span className="ml-2">[{log.level}]</span>
                <span className="ml-2">{log.message}</span>
              </div>
            )
          })}
        </div>
      </div>

      {isLoading && <div className="border-t border-gray-800 px-4 py-2 text-sm text-gray-400">Loading logs...</div>}
    </div>
  )
}
