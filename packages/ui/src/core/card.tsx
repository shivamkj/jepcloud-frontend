// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { clsxJoin } from 'ui/utils'

interface CardProp {
  title: string
  // CSS classes for additional section & body styling with tailwind
  sectionClass?: string
  bodyClass?: string
  children: React.ReactNode
}

export function SectionCard({ title, sectionClass, bodyClass, children }: CardProp) {
  return (
    <section className={clsxJoin('foreground shadow-card mb-5 w-full rounded-md', sectionClass)}>
      {title && (
        <h5 className="mb-3 border-b border-gray-300 p-4 text-sm font-semibold uppercase text-gray-900">{title}</h5>
      )}
      <div className={clsxJoin('p-4', bodyClass)}>{children}</div>
    </section>
  )
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsxJoin('foreground rounded-xl border border-gray-200 text-gray-950 shadow', className)}
      {...props}
    />
  )
}

interface CardHeaderProps {
  title?: string
  description?: string
  children?: React.ReactNode
}

export function CardHeader({ title, description, children }: CardHeaderProps) {
  return (
    <div className="flex flex-col gap-y-1.5 p-6">
      {title && <CardTitle>{title}</CardTitle>}
      {description && <div className="text-sm text-gray-500">{description}</div>}
      {children}
    </div>
  )
}

export function CardTitle({ children }: { children?: React.ReactNode }) {
  return <div className="font-semibold leading-none tracking-tight">{children}</div>
}

interface CardInnerProps {
  className?: string
  children?: React.ReactNode
}

export function CardContent({ className, ...props }: CardInnerProps) {
  return <div className={clsxJoin('p-6 pt-0', className)} {...props} />
}

export function CardFooter({ className, ...props }: CardInnerProps) {
  return <div className={clsxJoin('flex items-center p-6 pt-0', className)} {...props} />
}
