// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import logoSvg from '@assets/logo.svg'
import { logoutMutationArgs } from 'app/core/auth'
import { DarkModeToggle } from 'core/components/dark-mode'
import { useMutation } from 'core/react-query'
import { navigate, useLocation } from 'core/routing'
import { RrAngleSmallLeft } from 'icons/rr/fi-rr-angle-small-left'
import { RrAngleSmallUp } from 'icons/rr/fi-rr-angle-small-up'
import { RrBarsSort } from 'icons/rr/fi-rr-bars-sort'
import { RrCrossSmall } from 'icons/rr/fi-rr-cross-small'
import { RrDarkMode } from 'icons/rr/fi-rr-dark-mode'
import { RrInsightAlt } from 'icons/rr/fi-rr-insight-alt'
import { RrSettings } from 'icons/rr/fi-rr-settings'
import { RrShieldCheck } from 'icons/rr/fi-rr-shield-check'
import { RrSignOutAlt } from 'icons/rr/fi-rr-sign-out-alt'
import { RrUserTrust } from 'icons/rr/fi-rr-user-trust'
import { Avatar } from 'ui/basic/avatar'
import { Dialog, DialogContent, DialogTrigger } from 'ui/interactive/dialog'
import { DropdownMenu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from 'ui/interactive/menu'
import { Spinner } from 'ui/notify/spinner'
import { Menu, NestedMenu, NestedSidebarMenu, SidebarMenu } from 'ui/utils/sidebar-menu'

const navIconClass = 'ml-auto size-4 text-gray-950'

const navbarBtnClass =
  'cursor-default relative flex min-w-0 items-center gap-3 rounded-lg p-2 text-left text-sm font-medium text-gray-950'

interface ApplicationLayoutProps {
  children?: React.ReactNode
  menuList: Menu[]
  backLink?: string
  maxWidth?: string
}

export function ApplicationLayout({ children, backLink, menuList, maxWidth }: ApplicationLayoutProps) {
  return (
    <div className="foreground relative isolate flex min-h-svh w-full max-xl:flex-col">
      {/* Sidebar on desktop */}
      <div className="fixed inset-y-0 left-0 hidden w-64 xl:block">
        <SideBar menuList={menuList} backLink={backLink} />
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
              <SideBar menuList={menuList} backLink={backLink} />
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
                    <Avatar />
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
          <div className="mx-auto h-full" style={{ maxWidth: maxWidth ?? '72rem' }}>
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}

function SideBar({ menuList, backLink }: { menuList: Menu[]; backLink?: string }) {
  return (
    <nav className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-3 border-b border-gray-300 p-4">
        <img src={logoSvg} alt="Logo" className="size-8" />
        <span className="truncate">JepCloud</span>
      </div>

      {backLink && (
        <div
          className="mx-2 my-4 flex items-center rounded-lg border border-gray-200 p-1"
          onClick={(_) => navigate(backLink)}>
          <RrAngleSmallLeft className="size-4" />
          <span className="text-sm">Go Back</span>
        </div>
      )}

      <SideBarMenus menuList={menuList} />
      <DropdownMenu>
        <UserDetails />
        <AccountDropdownMenu />
      </DropdownMenu>
    </nav>
  )
}

function UserDetails() {
  // const { data: user } = useQuery(userQueryArgs)
  const user = {
    id: 99,
    firstName: 'John',
    lastName: 'Deo' as string | undefined,
    email: 'john@jepcloud.com',
    onboarding: 9,
  }

  return (
    <MenuTrigger className="flex items-center border-t border-gray-300 p-4 max-xl:hidden">
      <span className="flex min-w-0 items-center gap-3">
        <Avatar name={user.firstName + (user.lastName ?? '')} className="size-10" alt="" />
        <span className="min-w-0">
          <span className="block truncate text-left text-sm/5 font-medium text-gray-950">{user.firstName}</span>
          <span className="block truncate text-xs/5 font-normal text-gray-500">{user.email}</span>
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

function SideBarMenus({ menuList }: { menuList: Menu[] }) {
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
    return <SidebarMenu key={index} onClick={(_) => navigate(menu.id)} isSelected={pathname == menu.id} {...menu} />
  }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto p-2">
      <div className="flex flex-col gap-0.5">{menuList.map(renderMenu)}</div>
    </div>
  )
}
