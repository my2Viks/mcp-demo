'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Dialog, DialogPanel, Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react'
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline'

interface NavigationLink {
  name: string
  href: string
  children?: { name: string; href: string }[]
}

interface PublicHeaderProps {
  currentPath?: string
  onSignInClick?: () => void
  isLoggedIn?: boolean
  userEmail?: string
  onSignOut?: () => void
}

const defaultNavigation: NavigationLink[] = [
  { name: 'Product', href: '/#product' },
  {
    name: 'Docs',
    href: '/docs',
    children: [
      { name: 'APIs', href: '/docs/api' },
      { name: 'MCP Server', href: '/docs/mcp-server' },
    ],
  },
  { name: 'Partners', href: '/#partners' },
]

export default function PublicHeader({ 
  currentPath = '/',
  onSignInClick,
  isLoggedIn = false,
  userEmail = '',
  onSignOut
}: PublicHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-1.5">
            <span className="text-2xl">🛡️</span>
            <div className="flex items-start gap-1">
              <span className="text-xl font-bold text-gray-900 dark:text-white">InspecMCP</span>
              <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">BETA</span>
            </div>
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 dark:text-gray-200"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          {defaultNavigation.map((item) => {
            const isActive = currentPath === item.href || (item.href !== '/' && currentPath?.startsWith(item.href))
            
            if (item.children) {
              return (
                <Menu as="div" key={item.name} className="relative">
                  <MenuButton className={`flex items-center gap-x-1 text-sm/6 font-semibold transition-colors cursor-pointer ${
                    isActive 
                      ? 'text-indigo-600 dark:text-indigo-400' 
                      : 'text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400'
                  }`}>
                    {item.name}
                    <ChevronDownIcon aria-hidden="true" className="size-4" />
                  </MenuButton>
                  <MenuItems className="absolute left-0 z-10 mt-2 w-48 origin-top-left rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-none dark:bg-gray-900 dark:ring-white/10">
                    {item.children.map((child) => (
                      <MenuItem key={child.name}>
                        <Link
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/5 cursor-pointer"
                        >
                          {child.name}
                        </Link>
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>
              )
            }
            
            return (
              <Link 
                key={item.name} 
                href={item.href} 
                className={`text-sm/6 font-semibold transition-colors ${
                  isActive 
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : 'text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400'
                }`}
              >
                {item.name}
              </Link>
            )
          })}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
        </div>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:bg-gray-900 dark:sm:ring-gray-100/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-1.5">
              <span className="text-2xl">🛡️</span>
              <div className="flex items-start gap-1">
                <span className="text-xl font-bold text-gray-900 dark:text-white">InspecMCP</span>
                <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">BETA</span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700 dark:text-gray-200"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10 dark:divide-gray-500/30">
              <div className="space-y-2 py-6">
                {defaultNavigation.map((item) => (
                  <div key={item.name}>
                    <Link
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-white/5"
                    >
                      {item.name}
                    </Link>
                    {item.children && (
                      <div className="ml-6 mt-2 space-y-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="-mx-3 block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/5"
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}

