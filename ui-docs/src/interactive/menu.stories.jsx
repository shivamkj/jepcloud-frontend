// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Button } from 'ui/basic/button'
import { DropdownMenu, MenuContent, MenuItem, MenuLabel, MenuSeparator, MenuTrigger } from 'ui/interactive/menu'

export default {
  title: 'Interactive/DropdownMenu',
  component: DropdownMenu,
  subcomponents: { MenuLabel, MenuContent, MenuItem, MenuTrigger, MenuSeparator },
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export const DropdownMenuDemo = {
  render: (_) => (
    <DropdownMenu>
      <MenuTrigger asChild>
        <Button variant="outline">Open</Button>
      </MenuTrigger>
      <MenuContent className="w-56">
        <MenuLabel>My Account</MenuLabel>
        <MenuSeparator />
        <MenuItem label="Profile" shortcut="⇧⌘P" />
        <MenuItem label="Billing" shortcut="⌘B" />
        <MenuItem label="Settings" shortcut="⌘S" />
        <MenuItem label="Keyboard shortcuts" shortcut="⌘K" />
        <MenuSeparator />
        <MenuItem label="Team" />
        <MenuItem label="Invite users" />
        <MenuItem label="New Team" shortcut="⌘+T" />
        <MenuSeparator />
        <MenuItem label="GitHub" />
        <MenuItem label="Support" />
        <MenuItem label="API" disabled />
        <MenuSeparator />
        <MenuItem label="Log out" shortcut="⇧⌘Q" />
      </MenuContent>
    </DropdownMenu>
  ),
  args: {},
}
