// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { routes } from 'app/utils/route-paths'
import { navigate } from 'core/routing'
import { Clock, Database, Globe, PlusCircle, Server } from 'icons/lucide-react'
import { Button } from 'ui/core/button'
import { DropdownMenu, MenuContent, MenuItem, MenuTrigger } from 'ui/interactive/menu'

function CreateServiceMenu() {
  return (
    <DropdownMenu>
      <MenuTrigger asChild>
        <Button variant="outline" size="sm">
          <PlusCircle className="mr-2 size-4" />
          Add New Service
        </Button>
      </MenuTrigger>
      <MenuContent className="w-56">
        <MenuItem
          label="Backend Service"
          icon={<Server className="size-5 text-primary-600" />}
          onClick={() => navigate(routes.newBackend)}
        />
        <MenuItem label="Background Job" icon={<Clock className="size-5 text-primary-600" />} />
        <MenuItem
          label="Database"
          icon={<Database className="size-5 text-primary-600" />}
          onClick={() => navigate(routes.provisionDb)}
        />
        <MenuItem label="Static Site" icon={<Globe className="size-5 text-primary-600" />} />
      </MenuContent>
    </DropdownMenu>
  )
}

export default CreateServiceMenu
