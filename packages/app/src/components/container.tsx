// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

interface Props {
  children?: React.ReactNode
}

export const containerMd = <ContainerMd />

function ContainerMd({ children }: Props) {
  return <div className="mx-auto max-w-screen-md">{children}</div>
}

export const containerLg = <ContainerLg />

function ContainerLg({ children }: Props) {
  return <div className="mx-auto max-w-screen-lg">{children}</div>
}

export const containerXl = <ContainerXl />

function ContainerXl({ children }: Props) {
  return <div className="mx-auto max-w-screen-xl">{children}</div>
}
