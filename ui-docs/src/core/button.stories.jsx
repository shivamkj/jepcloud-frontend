// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { fn } from '@storybook/test'
import { RrWorld } from 'icons/rr/fi-rr-world'
import { Button } from 'ui/basic/button'

export default {
  title: 'Core/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn(), children: 'Button' },
}

// *** Color Varients ***

export const Default = {
  args: {
    variant: 'default',
    children: 'Button Component',
  },
}

export const Destructive = {
  args: {
    variant: 'destructive',
    children: 'Button Component',
  },
}

export const Ghost = {
  args: {
    variant: 'ghost',
    children: 'Button Component',
  },
}

export const Link = {
  args: {
    variant: 'link',
    children: 'Button Component',
  },
}

export const Outline = {
  args: {
    variant: 'outline',
    children: 'Button Component',
  },
}

// *** Size Varients ***

export const SizeDefault = {
  args: {
    size: 'default',
    children: 'Button Component',
  },
}

export const SizeIcon = {
  args: {
    size: 'icon',
    children: <RrWorld className="size-5" />,
  },
}

export const SizeLarge = {
  args: {
    size: 'lg',
    children: 'Button Component',
  },
}

export const SizeSmall = {
  args: {
    size: 'sm',
    children: 'Button Component',
  },
}
