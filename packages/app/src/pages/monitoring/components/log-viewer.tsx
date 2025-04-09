// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useVirtualizer } from 'core/lib'
import { useSSE } from 'core/sse'
import { RrCircleXmark } from 'icons/rr/fi-rr-circle-xmark'
import { RrDownload } from 'icons/rr/fi-rr-download'
import { RrPause } from 'icons/rr/fi-rr-pause'
import { RrPlay } from 'icons/rr/fi-rr-play'
import { RrTerminal } from 'icons/rr/fi-rr-terminal'
import { useRef, useState } from 'react'
import { Badge } from 'ui/core/badge'
import { Button } from 'ui/core/button'
import { clsx } from 'ui/utils'

interface LogViewerProps {
  endpoint: string
  hideClear?: boolean
  onClose?: (e: MessageEvent) => void
}

export function LogViewer({ endpoint, hideClear, onClose }: LogViewerProps) {
  const parentRef = useRef<HTMLDivElement>(null)
  const [logs, setLogs] = useState<string[]>([])
  const [pause, setPause] = useState(false)
  const pauseRef = useRef(false)
  const autoScrollRef = useRef(true)

  const rowVirtualizer = useVirtualizer({
    count: logs.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 24,
    overscan: 3,
  })

  function onMessage(event: MessageEvent) {
    if (pauseRef.current) return
    setLogs((prevLogs) => [...prevLogs, (event.data as string) + '\n'])
    if (!autoScrollRef.current) return
    // Use setTimeout to ensure the real DOM is updated with new logs by react before we scroll
    setTimeout(() => {
      parentRef.current?.scrollTo({
        top: parentRef.current.scrollHeight,
        behavior: 'instant',
      })
    }, 0)
  }

  useSSE({ endpoint, onMessage, onClose })

  function onScroll(e: React.UIEvent<HTMLDivElement>) {
    const element = e.currentTarget
    const isAtBottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 10 // 10px tolerance
    if (autoScrollRef.current != isAtBottom) autoScrollRef.current = isAtBottom
  }

  return (
    <div className="foreground flex h-96 flex-col rounded-lg border text-gray-950">
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-2">
        <div className="flex items-center gap-2">
          <RrTerminal className="size-4" />
          <h2 className="text-sm font-medium">Logs</h2>
        </div>
        <div className="flex items-center gap-2">
          {pause && <Badge variant="destructive">paused</Badge>}
          <Button variant="ghost" size="sm" onClick={() => downloadFile(logs, 'log.txt')} className="text-gray-800">
            <RrDownload className="size-4" />
          </Button>
          {!hideClear && (
            <Button variant="ghost" size="sm" onClick={() => setLogs([])} className="text-gray-800">
              <RrCircleXmark className="size-4" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPause((p) => (pauseRef.current = !p))}
            className="text-gray-800">
            {pause ? <RrPlay className="size-4" /> : <RrPause className="size-4" />}
          </Button>
        </div>
      </div>

      <div ref={parentRef} onScroll={onScroll} className="flex-1 overflow-auto font-mono text-sm">
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: '100%',
            position: 'relative',
          }}>
          {rowVirtualizer.getVirtualItems().map((virtualRow, index) => {
            const log = logs[virtualRow.index]
            return (
              <div
                key={index}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: `${virtualRow.size}px`,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
                className={clsx('whitespace-nowrap px-4 py-1 text-sm')}>
                {log}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function downloadFile(content: string[], filename: string) {
  const blob = new Blob(content, { type: 'text/plain' })

  // Create a download link
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename

  // Trigger the download
  document.body.appendChild(a)
  a.click()

  // Clean up
  setTimeout(() => {
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, 0)
}
