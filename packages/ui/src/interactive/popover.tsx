// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import {
  autoUpdate,
  flip,
  FloatingFocusManager,
  FloatingPortal,
  Middleware,
  offset,
  Placement,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
} from '@floating-ui/react'
import { cloneElement, createContext, isValidElement, useMemo, useState } from 'react'
import { clsx, getContext } from 'ui/utils'

const MODEL = false // Details: https://floating-ui.com/docs/popover#modal-and-non-modal-behavior

interface PopoverOptions {
  initialOpen?: boolean
  placement?: Placement
  fallbackPlacements?: Placement[]
  modal?: boolean
  open?: boolean
  middleware?: Middleware[]
  onOpenCallback?: (open: boolean) => void
  setOpen?: (open: boolean) => void
}

// Source: https://floating-ui.com/docs/popover (includes some modifications)

function usePopover({
  placement = 'bottom',
  open: ctrOpen,
  setOpen: ctrSetOpen,
  middleware: propMiddleware,
  ...props
}: PopoverOptions = {}) {
  const [open, setOpen] = ctrOpen && ctrSetOpen ? [ctrOpen, ctrSetOpen] : useState(props.initialOpen ?? false)

  const middleware: Middleware[] = [
    offset(5),
    flip({
      crossAxis: placement.includes('-'),
      fallbackAxisSideDirection: 'end',
      fallbackPlacements: props.fallbackPlacements,
      padding: 5,
    }),
    shift({ padding: 5 }),
  ]
  if (propMiddleware != null) middleware.push(...propMiddleware)

  const data = useFloating({
    placement,
    open,
    onOpenChange:
      props.onOpenCallback != null
        ? (open) => {
            setOpen(open)
            props.onOpenCallback!(open)
          }
        : setOpen,
    whileElementsMounted: autoUpdate,
    middleware: middleware,
    strategy: 'fixed',
  })
  const click = useClick(data.context, { enabled: ctrOpen == null })
  const dismiss = useDismiss(data.context)
  const interactions = useInteractions([click, dismiss])

  return useMemo(() => ({ open, setOpen, ...interactions, ...data }), [open, setOpen, interactions, data])
}

type ContextType = ReturnType<typeof usePopover>

export const PopoverContext = createContext<ContextType | null>(null)

interface PopoverProps extends PopoverOptions {
  children: React.ReactNode
}

// This can accept any props as options, e.g. `placement`, or other positioning options.
export function Popover({ children, ...props }: PopoverProps) {
  const popover = usePopover(props)
  return <PopoverContext.Provider value={popover}>{children}</PopoverContext.Provider>
}

interface PopoverTriggerProps {
  children: React.ReactNode
  className?: string
  disabled?: boolean
  asChild?: boolean
  style?: React.CSSProperties
}

export function PopoverTrigger({ children, asChild, ...props }: PopoverTriggerProps) {
  const context = getContext(PopoverContext)

  // `asChild` allows the user to pass any element as the anchor
  if (asChild) {
    if (import.meta.env.DEV) {
      if (!isValidElement(children)) {
        throw new Error('To use PopoverTrigger child with asChild children must a single valid JSX react element')
      }
    }
    return cloneElement(
      children as React.ReactElement,
      context.getReferenceProps({
        ref: context.refs.setReference,
        ...props,
        ...(children as React.ReactElement).props,
        'data-state': context.open ? 'open' : 'closed',
      })
    )
  }

  return (
    <button
      type="button"
      ref={context.refs.setReference}
      data-state={context.open ? 'open' : 'closed'}
      {...context.getReferenceProps(props)}>
      {children}
    </button>
  )
}

interface PopoverContentProps {
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export function PopoverContent({ className, ...props }: PopoverContentProps) {
  const { context: floatingContext, ...context } = getContext(PopoverContext)
  if (!floatingContext.open) return null

  return (
    <FloatingPortal>
      <FloatingFocusManager context={floatingContext} modal={MODEL}>
        <div
          className={clsx(
            'foreground z-50 rounded-md border text-gray-900 shadow-cxl shadow-black/30 outline-none dark:shadow-black/70',
            className
          )}
          ref={context.refs.setFloating}
          style={context.floatingStyles}
          {...context.getFloatingProps(props)}>
          {props.children}
        </div>
      </FloatingFocusManager>
    </FloatingPortal>
  )
}

export function PopoverClose(props: React.ComponentProps<'button'>) {
  const { setOpen } = getContext(PopoverContext)
  return (
    <button
      type="button"
      {...props}
      onClick={(event) => {
        props.onClick?.(event)
        setOpen(false)
      }}
    />
  )
}
