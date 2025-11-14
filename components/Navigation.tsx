'use client'

import Link from 'next/link'
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

interface NavigationLink {
  name: string
  href: string
}

interface NavigationProps {
  currentPath?: string
  links?: NavigationLink[]
}

export default function Navigation({ currentPath = '/browse', links }: NavigationProps) {
  const userEmail = 'demo@inspecmcp.ai'

  // Default navigation links
  const defaultLinks: NavigationLink[] = [
    { name: 'Browse', href: '/browse' },
    { name: 'Request Scan', href: '/scan' },
  ]

  const navigationLinks = links || defaultLinks

  const handleSignOut = () => {
    // Redirect to home page
    window.location.href = '/'
  }

  return (
    <Disclosure
      as="nav"
      className="relative z-50 bg-white shadow-sm dark:bg-gray-800/50 dark:shadow-none dark:after:pointer-events-none dark:after:absolute dark:after:inset-x-0 dark:after:bottom-0 dark:after:h-px dark:after:bg-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex">
            <div className="mr-2 -ml-2 flex items-center md:hidden">
              {/* Mobile menu button */}
              <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-600 dark:hover:bg-white/5 dark:hover:text-white dark:focus:outline-indigo-500">
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Open main menu</span>
                <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
              </DisclosureButton>
            </div>
            <div className="flex shrink-0 items-center">
              <Link href="/" className="flex items-center gap-1.5">
                <span className="text-2xl">🛡️</span>
                <div className="flex items-start gap-1">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">InspecMCP</span>
                  <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">BETA</span>
                </div>
              </Link>
            </div>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              {navigationLinks.map((item) => {
                const isActive = currentPath === item.href || currentPath?.startsWith(item.href)
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`inline-flex items-center border-b-2 px-1 pt-1 text-sm transition-colors ${
                      isActive
                        ? 'border-indigo-600 font-semibold text-gray-900 dark:border-indigo-500 dark:text-white'
                        : 'border-transparent font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-300 dark:hover:border-white/20 dark:hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>
          <div className="flex items-center">
            <div className="hidden md:flex md:shrink-0 md:items-center">
              <Menu as="div" className="relative ml-3">
                <MenuButton className="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-indigo-500 cursor-pointer">
                  <span className="absolute -inset-1.5" />
                  <span className="sr-only">Open user menu</span>
                  <div className="size-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-700 dark:text-gray-300 font-semibold text-sm">
                    {userEmail[0].toUpperCase()}
                  </div>
                </MenuButton>
                <MenuItems
                  transition
                  className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg outline outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-75 data-leave:ease-in dark:bg-gray-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10"
                >
                  <div className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-gray-700">
                    {userEmail}
                  </div>
                  <MenuItem>
                    <button
                      onClick={handleSignOut}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden dark:text-gray-300 dark:data-focus:bg-white/5 cursor-pointer"
                    >
                      Sign out
                    </button>
                  </MenuItem>
                </MenuItems>
              </Menu>
            </div>
          </div>
        </div>
      </div>

      <DisclosurePanel className="md:hidden">
        <div className="space-y-1 pt-2 pb-3">
          {navigationLinks.map((item) => {
            const isActive = currentPath === item.href || currentPath?.startsWith(item.href)
            return (
              <DisclosureButton
                key={item.name}
                as={Link}
                href={item.href}
                className={`block border-l-4 py-2 pr-4 pl-3 text-base font-medium sm:pr-6 sm:pl-5 ${
                  isActive
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-600/10 dark:text-indigo-400'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 dark:text-gray-300 dark:hover:border-white/20 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                {item.name}
              </DisclosureButton>
            )
          })}
        </div>
        <div className="border-t border-gray-200 pt-4 pb-3 dark:border-white/10">
          <div className="flex items-center px-4 sm:px-6">
            <div className="shrink-0">
              <div className="size-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-700 dark:text-gray-300 font-semibold">
                {userEmail[0].toUpperCase()}
              </div>
            </div>
            <div className="ml-3">
              <div className="text-base font-medium text-gray-800 dark:text-white">Demo User</div>
              <div className="text-sm font-medium text-gray-500 dark:text-gray-400">{userEmail}</div>
            </div>
          </div>
          <div className="mt-3 space-y-1">
            <DisclosureButton
              as="button"
              onClick={handleSignOut}
              className="block px-4 py-2 text-base font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white w-full text-left cursor-pointer"
            >
              Sign out
            </DisclosureButton>
          </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}

