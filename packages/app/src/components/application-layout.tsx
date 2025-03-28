// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import logoSvg from '@assets/logo.svg'
import { logoutMutationArgs, userQueryArgs } from 'app/utils/auth'
import { mainSidebarMenus } from 'app/utils/menu'
import { DarkModeToggle } from 'core/dark-mode'
import { useMutation, useQuery } from 'core/react-query'
import { navigate, useLocation } from 'core/routing'
import { RrAngleSmallDown } from 'icons/rr/fi-rr-angle-small-down'
import { RrAngleSmallUp } from 'icons/rr/fi-rr-angle-small-up'
import { RrBarsSort } from 'icons/rr/fi-rr-bars-sort'
import { RrCrossSmall } from 'icons/rr/fi-rr-cross-small'
import { RrDarkMode } from 'icons/rr/fi-rr-dark-mode'
import { RrInsightAlt } from 'icons/rr/fi-rr-insight-alt'
import { RrPlus } from 'icons/rr/fi-rr-plus'
import { RrSettings } from 'icons/rr/fi-rr-settings'
import { RrShieldCheck } from 'icons/rr/fi-rr-shield-check'
import { RrSignOutAlt } from 'icons/rr/fi-rr-sign-out-alt'
import { RrUserTrust } from 'icons/rr/fi-rr-user-trust'
import { Avatar } from 'ui/core/avatar'
import { Dialog, DialogContent, DialogTrigger } from 'ui/interactive/dialog'
import { DropdownMenu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from 'ui/interactive/menu'
import { Spinner } from 'ui/notify/spinner'
import { clsx } from 'ui/utils'
import { Menu, NestedMenu, NestedSidebarMenu, SidebarMenu } from 'ui/utils/sidebar-menu'

const navIconClass = 'ml-auto size-4 text-gray-950'

const navbarBtnClass = clsx(
  'cursor-default',
  'relative flex min-w-0 items-center gap-3 rounded-lg p-2 text-left text-sm font-medium text-gray-950'
)

export function ApplicationLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="foreground relative isolate flex min-h-svh w-full max-xl:flex-col">
      {/* Sidebar on desktop */}
      <div className="fixed inset-y-0 left-0 hidden w-64 xl:block">
        <SideBar />
      </div>

      <Dialog>
        {/* Sidebar on mobile */}
        <DialogContent className="xl:hidden">
          <div className="fixed inset-y-0 w-full max-w-80 p-2 transition duration-300 ease-in-out">
            <div className="flex h-full flex-col rounded-lg bg-gray-10 shadow-sm ring-1 ring-gray-200">
              <div className="-mb-3 px-4 pt-3">
                <DialogTrigger asChild>
                  <span className="relative">
                    <button aria-label="Close navigation" className={navbarBtnClass}>
                      <RrCrossSmall className="size-5" />
                    </button>
                  </span>
                </DialogTrigger>
              </div>
              <SideBar />
            </div>
          </div>
        </DialogContent>

        {/* Navbar on mobile */}
        <header className="flex items-center px-4 xl:hidden">
          <DialogTrigger aria-label="Open navigation" className="py-2.5">
            <RrBarsSort className="size-5" />
          </DialogTrigger>
          <div className="min-w-0 flex-1">
            <nav className="flex flex-1 items-center gap-4 py-2.5">
              <div aria-hidden="true" className="-ml-4 flex-1" />
              <div className="flex items-center gap-3">
                <DropdownMenu>
                  <MenuTrigger>
                    <Avatar src="/users/erica.jpg" />
                  </MenuTrigger>
                  <AccountDropdownMenu />
                </DropdownMenu>
              </div>
            </nav>
          </div>
        </header>
      </Dialog>

      {/* Content */}
      <main className="grow pb-2 xl:pl-64 xl:pr-2 xl:pt-2">
        <div className="background h-full rounded-xl p-8">
          <div className="mx-auto h-full max-w-6xl">{children}</div>
        </div>
      </main>
    </div>
  )
}

function SideBar() {
  return (
    <nav className="flex h-full min-h-0 flex-col">
      <DropdownMenu>
        <MenuTrigger className="flex items-center gap-3 border-b border-gray-300 p-4">
          <img src={logoSvg} alt="Logo" className="size-8" />
          <span className="truncate">JepCloud</span>
          <RrAngleSmallDown className={navIconClass} />
        </MenuTrigger>
        <MenuContent className="min-w-72 p-2">
          <MenuItem label="Prod" icon={<Avatar src="/teams/catalyst.svg" className="size-5" />} />
          <MenuItem label="Internal" icon={<Avatar className="size-5 bg-primary-600 text-gray-10" />} />
          <MenuSeparator />
          <MenuItem label="New Projects" icon={<RrPlus />} />
        </MenuContent>
      </DropdownMenu>

      <SideBarMenus />
      <DropdownMenu>
        <UserDetails />
        <AccountDropdownMenu />
      </DropdownMenu>
    </nav>
  )
}

function UserDetails() {
  const { data: user } = useQuery(userQueryArgs)

  return (
    <MenuTrigger className="flex items-center border-t border-gray-300 p-4 max-xl:hidden">
      <span className="flex min-w-0 items-center gap-3">
        <Avatar name={user!.firstName + (user?.lastName ?? '')} className="size-10" alt="" />
        <span className="min-w-0">
          <span className="block truncate text-left text-sm/5 font-medium text-gray-950">{user!.firstName}</span>
          <span className="block truncate text-xs/5 font-normal text-gray-500">{user!.email}</span>
        </span>
      </span>
      <RrAngleSmallUp className={navIconClass} />
    </MenuTrigger>
  )
}

function AccountDropdownMenu() {
  const { mutate, isPending } = useMutation(logoutMutationArgs)

  return (
    <MenuContent className="min-w-72 p-2">
      <MenuItem label="My account" icon={<RrUserTrust className="size-5 fill-gray-500" />} />
      <MenuItem label="Settings" icon={<RrSettings className="size-5 fill-gray-500" />} />
      <MenuSeparator />
      <MenuItem label="Privacy policy" icon={<RrShieldCheck className="size-5 fill-gray-500" />} />
      <MenuItem label="Share feedback" icon={<RrInsightAlt className="size-5 fill-gray-500" />} />
      <MenuSeparator />
      <div className="mx-3 flex items-center">
        <RrDarkMode className="mr-2 size-4 self-center text-gray-500" />
        <label className="text-sm">Dark Mode</label>
        <span className="grow"></span>
        <DarkModeToggle />
      </div>
      <MenuSeparator />
      <MenuItem
        label="Logout"
        icon={isPending ? <Spinner size="sm" /> : <RrSignOutAlt className="size-5 fill-gray-500" />}
        onClick={isPending ? undefined : () => mutate()}
      />
    </MenuContent>
  )
}

function SideBarMenus() {
  const { pathname } = useLocation()

  function renderMenu(menu: NestedMenu, index: number) {
    if (menu.innerMenus != null) {
      return (
        <NestedSidebarMenu
          key={index}
          name={menu.name}
          icon={menu.icon}
          defaultExpanded={menu.innerMenus.some((menu: Menu) => pathname.startsWith(menu.id))}>
          {menu.innerMenus.map(renderMenu)}
        </NestedSidebarMenu>
      )
    }
    return (
      <SidebarMenu key={index} onClick={(_) => navigate(menu.id)} isSelected={pathname.startsWith(menu.id)} {...menu} />
    )
  }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto p-2">
      <div className="flex flex-col gap-0.5">{mainSidebarMenus.map(renderMenu)}</div>
    </div>
  )
}
