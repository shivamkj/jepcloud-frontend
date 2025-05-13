// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { logoutMutationArgs } from 'app/utils/auth'
import { Header } from 'shared/components/header'
import { Badge } from 'ui/core/badge'
import { Card } from 'ui/core/card'

interface Props {
  title: string
  description?: string
  step: number
  maxWidth?: number
  children: React.ReactNode
}

interface _ShellProps extends Props {
  totalSteps: number
  header: {
    title: string
    description?: string
  }
}

export function ProjectShell({ title, description, step, maxWidth, children }: Props) {
  return (
    <Shell
      totalSteps={4}
      header={{
        title: 'Setup New Project',
        description: "Let's set up your new Project",
      }}
      title={title}
      description={description}
      step={step}
      children={children}
      maxWidth={maxWidth}
    />
  )
}

export function OnboardingShell({ title, description, step, children }: Props) {
  return (
    <Shell
      totalSteps={3}
      header={{
        title: 'Welcome to JepCloud',
        description: "Let's set up your account",
      }}
      title={title}
      description={description}
      step={step}
      children={children}
    />
  )
}

function Shell({ title, description, header, step, totalSteps, maxWidth, children }: _ShellProps) {
  return (
    <>
      <Header logoutOptions={logoutMutationArgs} />

      <div className="flex items-center justify-center p-4">
        <Card className="w-full max-w-lg p-8" style={{ maxWidth }}>
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-semibold tracking-tighter">{header.title}</h1>
            {header.description && <p className="text-gray-500">{header.description}</p>}
          </div>

          <div className="mb-6">
            <Badge variant="outline">
              Step {step}/{totalSteps}
            </Badge>
            <div className="text-xl font-medium text-gray-900">{title}</div>
            {description && <div className="text-sm text-gray-500">{description}</div>}
          </div>

          <div>{children}</div>
        </Card>
      </div>
    </>
  )
}
