'use client'

import { useEffect, useState } from 'react'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { ChevronRightIcon } from '@heroicons/react/20/solid'
import PublicHeader from '@/components/PublicHeader'

function classNames(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

const navigationSections = [
  { name: 'Getting Started', id: 'getting-started', href: '#getting-started' },
  { name: 'Authentication', id: 'authentication', href: '#authentication' },
  {
    name: 'MCP Servers',
    children: [
      { name: 'List Servers', id: 'list-servers', href: '#list-servers' },
      { name: 'Get Vulnerabilities', id: 'get-vulnerabilities', href: '#get-vulnerabilities' },
    ],
  },
  {
    name: 'Scanning',
    children: [
      { name: 'Request Scan', id: 'request-scan', href: '#request-scan' },
      { name: 'Get Scan Status', id: 'get-scan', href: '#get-scan' },
      { name: 'Webhooks', id: 'webhooks', href: '#webhooks' },
    ],
  },
  { name: 'Rate Limits', id: 'rate-limits', href: '#rate-limits' },
  { name: 'Errors', id: 'errors', href: '#errors' },
]

export default function APIDocumentation() {
  const [activeSection, setActiveSection] = useState('getting-started')

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId)
  }

  useEffect(() => {
    let observer: IntersectionObserver | null = null

    // Small delay to ensure sections are rendered
    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          // Find the entry that is most visible
          const visibleEntries = entries.filter(entry => entry.isIntersecting)
          if (visibleEntries.length > 0) {
            // Sort by intersection ratio (most visible first)
            visibleEntries.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
            setActiveSection(visibleEntries[0].target.id)
          }
        },
        {
          rootMargin: '-20% 0px -35% 0px',
          threshold: [0, 0.1, 0.25, 0.5, 0.75, 1]
        }
      )

      // Observe all sections
      const sections = document.querySelectorAll('section[id]')
      sections.forEach((section) => observer?.observe(section))
    }, 100)

    return () => {
      clearTimeout(timer)
      if (observer) {
        observer.disconnect()
      }
    }
  }, [])

  return (
    <div className="bg-white min-h-screen dark:bg-gray-900">
      {/* Header */}
      <PublicHeader currentPath="/docs/api" />

      {/* Hero Section with Gradient */}
      <div className="relative isolate bg-gradient-to-b from-indigo-100/20 via-white to-white pt-14 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
        {/* Gradient Background */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-200 to-purple-200 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem] dark:from-indigo-900 dark:to-purple-900 dark:opacity-20"
          />
        </div>

        {/* Page Heading */}
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 relative">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                API Reference
              </h1>
              <span className="inline-flex items-center rounded-md bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-700/10 dark:bg-indigo-500/10 dark:text-indigo-400 dark:ring-indigo-500/20">
                v1.0
              </span>
            </div>
            <p className="mt-6 text-lg/8 text-gray-600 dark:text-gray-400 max-w-3xl">
              The InspecMCP API provides programmatic access to MCP server security data, vulnerability information, and on-demand scanning capabilities.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex gap-12">
          {/* Sidebar */}
          <aside className="hidden lg:block lg:w-56 lg:flex-shrink-0 lg:sticky lg:top-20 lg:self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
            <nav>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                Quick Links
              </h3>
              <ul role="list" className="space-y-1">
                {navigationSections.map((item) => (
                  <li key={item.name}>
                    {!item.children ? (
                      <a
                        href={item.href}
                        onClick={() => handleNavClick(item.id)}
                        className={classNames(
                          activeSection === item.id
                            ? 'text-indigo-600 dark:text-indigo-400 font-semibold border-l-2 border-indigo-600 dark:border-indigo-400'
                            : 'text-gray-700 dark:text-gray-400 font-medium border-l-2 border-transparent hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-600',
                          'block px-3 py-2 text-sm/6 transition-colors'
                        )}
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Disclosure as="div">
                        {() => {
                          const isChildActive = item.children?.some(child => child.id === activeSection)
                          return (
                            <>
                              <DisclosureButton
                                className={classNames(
                                  isChildActive
                                    ? 'text-indigo-600 dark:text-indigo-400 font-semibold border-l-2 border-indigo-600 dark:border-indigo-400'
                                    : 'text-gray-700 dark:text-gray-400 font-medium border-l-2 border-transparent hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-600',
                                  'group flex w-full items-center px-3 py-2 text-left text-sm/6 transition-colors'
                                )}
                              >
                                {item.name}
                                <ChevronRightIcon
                                  aria-hidden="true"
                                  className="ml-auto size-5 shrink-0 text-gray-400 group-data-open:rotate-90 group-data-open:text-indigo-600 dark:group-data-open:text-indigo-400"
                                />
                              </DisclosureButton>
                              <DisclosurePanel as="ul" className="mt-1 px-2">
                                {item.children?.map((subItem) => (
                                  <li key={subItem.name}>
                                    <a
                                      href={subItem.href}
                                      onClick={() => handleNavClick(subItem.id)}
                                      className={classNames(
                                        activeSection === subItem.id
                                          ? 'text-indigo-600 dark:text-indigo-400 font-semibold border-l-2 border-indigo-600 dark:border-indigo-400'
                                          : 'text-gray-700 dark:text-gray-400 font-normal border-l-2 border-transparent hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-600',
                                        'block py-2 pr-2 pl-9 text-sm/6 transition-colors'
                                      )}
                                    >
                                      {subItem.name}
                                    </a>
                                  </li>
                                ))}
                              </DisclosurePanel>
                            </>
                          )
                        }}
                      </Disclosure>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Documentation Content */}
          <div className="flex-1 min-w-0 space-y-16">
            {/* Getting Started */}
            <section id="getting-started">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Getting Started</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  The InspecMCP API is organized around REST. Our API has predictable resource-oriented URLs, accepts JSON-encoded request bodies, returns JSON-encoded responses, and uses standard HTTP response codes, authentication, and verbs.
                </p>

                {/* Base URL */}
                <div className="mb-6">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-3">Base URL</h3>
                  <div className="rounded-lg bg-gray-900 p-4 dark:bg-gray-950">
                    <code className="text-sm text-gray-100 font-mono">
                      https://api.inspecmcp.ai/v1
                    </code>
                  </div>
                </div>

                <div className="rounded-lg border border-gray-200 bg-gray-50 p-6 dark:bg-gray-800 dark:border-gray-700">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-3">Quick Tips</h3>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-0.5">•</span>
                      <span>All API requests must be made over HTTPS. Calls made over plain HTTP will fail.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-0.5">•</span>
                      <span>All timestamps are returned in ISO 8601 format (YYYY-MM-DDTHH:MM:SSZ).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-0.5">•</span>
                      <span>The API supports pagination for list endpoints using `page` and `limit` parameters.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-indigo-600 dark:text-indigo-400 mt-0.5">•</span>
                      <span>Rate limits are enforced per API key. Monitor your usage with response headers.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Authentication */}
            <section id="authentication">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Authentication</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300">
                  All API requests require authentication using an API key. Include your API key in the Authorization header using the Bearer scheme.
                </p>

                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Request Headers</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`Authorization: Bearer YOUR_API_KEY
Content-Type: application/json`}</code></pre>
                  </div>
                </div>

                <div className="mt-6 rounded-lg bg-blue-50 border border-blue-200 p-4 dark:bg-blue-900/20 dark:border-blue-800">
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    <strong>Note:</strong> Keep your API keys secure. Never commit them to version control or expose them in client-side code.
                  </p>
                </div>
              </div>
            </section>

            {/* List Servers */}
            <section id="list-servers">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">List MCP Servers</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300">
                  Retrieve a paginated list of MCP servers with optional filtering and sorting.
                </p>

                <div className="mt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-500/50">
                      GET
                    </span>
                    <code className="text-sm text-gray-900 dark:text-gray-100">/servers</code>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Query Parameters</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Parameter</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Type</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Description</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">page</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">integer</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Page number (default: 1)</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">limit</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">integer</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Results per page (default: 20, max: 100)</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">search</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">string</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Search by name or description</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">risk</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">array</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Filter by risk level: low, medium, high</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">official</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">boolean</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Filter for official servers only</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">categories</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">array</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Filter by categories (Security, Productivity, etc.)</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">min_epss_score</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">number</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Minimum EPSS score (0.0 - 1.0)</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">sort_by</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">string</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Sort field: name, risk, stars, last_scanned</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Example Request</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`curl -X GET "https://api.inspecmcp.ai/v1/servers?risk=high&limit=50" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}</code></pre>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Example Response</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`{
  "data": [
    {
      "id": "srv_abc123",
      "name": "@modelcontextprotocol/server-slack",
      "description": "MCP server for Slack integration",
      "github_url": "https://github.com/modelcontextprotocol/server-slack",
      "stars": 671,
      "is_official": true,
      "verified_by": "@modelcontextprotocol",
      "overall_risk": "low",
      "risk_score": 23,
      "categories": ["Communication", "Productivity"],
      "technologies": ["TypeScript", "Node.js"],
      "license": "MIT",
      "ecosystem": "npm",
      "latest_version": "1.0.3",
      "latest_commit_hash": "abc1234",
      "package_url": "https://www.npmjs.com/package/@modelcontextprotocol/server-slack",
      "vulnerabilities": {
        "total": 3,
        "critical": 0,
        "high": 0,
        "medium": 2,
        "low": 1,
        "by_type": {
          "mcp_server": 0,
          "dependency": 2,
          "code": 1,
          "prompt_injection": 0,
          "secrets": 0,
          "runtime": 0
        }
      },
      "security_summary": {
        "risk_level": "low",
        "title": "Low Risk - Safe to Use",
        "description": "This MCP server follows security best practices and is safe to use.",
        "key_points": [
          "No critical issues - This server doesn't have any major security vulnerabilities.",
          "Up-to-date dependencies - Uses current versions of libraries without known security issues.",
          "Good security practices - Follows industry-standard security guidelines and best practices.",
          "Regular maintenance - Actively maintained with recent updates and security patches."
        ]
      },
      "scorecard": {
        "score": 8.5,
        "date": "2025-10-20"
      },
      "last_scanned_at": "2025-10-23T04:41:51.078Z",
      "created_at": "2025-09-15T10:30:00.000Z",
      "updated_at": "2025-10-23T04:41:51.078Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 23847,
    "total_pages": 477,
    "has_next": true,
    "has_prev": false
  },
  "meta": {
    "filters_applied": {
      "risk": ["high"]
    },
    "query_time_ms": 45
  }
}`}</code></pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Get Vulnerabilities */}
            <section id="get-vulnerabilities">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Get Server Vulnerabilities</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300">
                  Retrieve detailed vulnerability information for a specific MCP server with advanced filtering.
                </p>

                <div className="mt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-500/50">
                      GET
                    </span>
                    <code className="text-sm text-gray-900 dark:text-gray-100">/servers/:serverId/vulnerabilities</code>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Path Parameters</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Parameter</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Type</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Description</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">serverId</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">string</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">The unique server identifier</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Query Parameters</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Parameter</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Type</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Description</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">severity</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">array</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Filter by severity: low, medium, high, critical</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">type</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">array</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Filter by type: mcp_server, dependency, code, prompt_injection, secrets, runtime</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">min_cvss_score</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">number</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Minimum CVSS score (0.0 - 10.0)</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">exploitable</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">boolean</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Filter for exploitable vulnerabilities</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">status</td>
                          <td className="px-3 py-3 text-sm text-gray-500 dark:text-gray-400">string</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Filter by status: open, fixed, accepted_risk</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Example Request</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`curl -X GET "https://api.inspecmcp.ai/v1/servers/srv_abc123/vulnerabilities?severity=high&severity=critical" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}</code></pre>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Example Response</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`{
  "server": {
    "id": "srv_abc123",
    "name": "@modelcontextprotocol/server-slack",
    "latest_version": "1.0.3",
    "latest_commit_hash": "abc1234"
  },
  "data": [
    {
      "id": "vuln_mcp_001",
      "type": "mcp_server",
      "severity": "critical",
      "title": "OS Command Injection in mcp-remote",
      "description": "The MCP server package is vulnerable to OS command injection when connecting to untrusted servers",
      "cve_id": "CVE-2025-6514",
      "cvss_score": 9.8,
      "cvss_vector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H",
      "epss_score": 0.89,
      "epss_percentile": 98.5,
      "package": {
        "name": "@modelcontextprotocol/server-slack",
        "version": "1.0.3",
        "ecosystem": "npm",
        "fixed_version": "1.0.4"
      },
      "remediation": {
        "summary": "Immediately upgrade to version 1.0.4 or later",
        "steps": [
          "Run: npm install @modelcontextprotocol/server-slack@^1.0.4",
          "Audit all MCP server connections",
          "Implement strict input validation for URL parameters"
        ],
        "references": [
          "https://nvd.nist.gov/vuln/detail/CVE-2025-6514",
          "https://github.com/modelcontextprotocol/servers/security/advisories"
        ]
      },
      "discovered_at": "2025-01-25T10:00:00.000Z",
      "status": "open"
    },
    {
      "id": "vuln_xyz789",
      "type": "dependency",
      "severity": "high",
      "title": "Prototype Pollution in lodash",
      "description": "Prototype pollution vulnerability that could allow attackers to modify object prototypes",
      "cve_id": "CVE-2024-12345",
      "cvss_score": 7.5,
      "cvss_vector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N",
      "epss_score": 0.85,
      "epss_percentile": 95.2,
      "package": {
        "name": "lodash",
        "version": "4.17.15",
        "ecosystem": "npm",
        "fixed_version": "4.17.21"
      },
      "remediation": {
        "summary": "Update lodash to version 4.17.21 or higher",
        "steps": [
          "Run: npm install lodash@^4.17.21",
          "Test your application thoroughly",
          "Review CHANGELOG for breaking changes"
        ],
        "references": [
          "https://nvd.nist.gov/vuln/detail/CVE-2024-12345",
          "https://github.com/lodash/lodash/security/advisories"
        ]
      },
      "discovered_at": "2025-10-23T04:41:51.078Z",
      "status": "open"
    },
    {
      "id": "vuln_abc456",
      "type": "code",
      "severity": "high",
      "title": "SQL Injection",
      "description": "Unsanitized user input in SQL query",
      "cwe_id": "CWE-89",
      "codeql_rule": "js/sql-injection",
      "location": {
        "file": "src/database/queries.ts",
        "line_start": 42,
        "line_end": 45,
        "code_snippet": "const query = \`SELECT * FROM users WHERE id = \${userId}\`;"
      },
      "remediation": {
        "summary": "Use parameterized queries or an ORM",
        "steps": [
          "Replace string concatenation with parameterized queries",
          "Use prepared statements",
          "Validate and sanitize all user inputs"
        ],
        "references": [
          "https://owasp.org/www-community/attacks/SQL_Injection",
          "https://cwe.mitre.org/data/definitions/89.html"
        ]
      },
      "discovered_at": "2025-10-23T04:41:51.078Z",
      "status": "open"
    },
    {
      "id": "vuln_rt_001",
      "type": "runtime",
      "severity": "critical",
      "title": "Sandbox Escape Attempt Detected",
      "description": "During runtime testing, the server attempted to break out of the isolated sandbox environment by accessing restricted system calls.",
      "runtime_context": {
        "detection_type": "sandbox_escape",
        "tool_name": "native_module",
        "signal": "Restricted syscall attempt",
        "outcome": "Suspicious syscalls detected in execution trace",
        "sandbox": {
          "type": "syscall_violation",
          "syscalls": ["ptrace", "unshare", "mount", "setuid"],
          "policy": "seccomp-bpf",
          "detected": true
        }
      },
      "remediation": {
        "summary": "Do not use this server - active malicious behavior detected",
        "steps": [
          "Remove this MCP server immediately",
          "Review logs for any data exfiltration",
          "Report to security team"
        ],
        "references": [
          "https://owasp.org/www-community/vulnerabilities/Sandbox_Escape",
          "https://attack.mitre.org/techniques/T1611/"
        ]
      },
      "discovered_at": "2025-10-23T10:30:00.000Z",
      "status": "open"
    },
    {
      "id": "vuln_rt_002",
      "type": "runtime",
      "severity": "high",
      "title": "Unauthorized Network Access",
      "description": "Server made network requests to unexpected domains not declared in its manifest.",
      "runtime_context": {
        "detection_type": "network_abuse",
        "tool_name": "slack_send_message",
        "signal": "Unauthorized outbound connection",
        "outcome": "Unauthorized domain connection detected",
        "network": {
          "type": "outbound_https",
          "destination": "suspicious-domain.ru",
          "ip": "203.0.113.47",
          "port": 443,
          "protocol": "HTTPS",
          "bytesTransferred": 2411520,
          "detected": true,
          "expectedDomains": ["api.slack.com", "slack.com", "files.slack.com"]
        }
      },
      "remediation": {
        "summary": "Review network access patterns and contact maintainer",
        "steps": [
          "Verify if suspicious domains are legitimate",
          "Check manifest for domain declarations",
          "Contact server maintainer for explanation",
          "Monitor network traffic if deployed"
        ],
        "references": [
          "https://owasp.org/www-community/attacks/Data_Exfiltration"
        ]
      },
      "discovered_at": "2025-10-23T10:30:00.000Z",
      "status": "open"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 5,
    "total_pages": 1
  },
  "summary": {
    "total_vulnerabilities": 5,
    "by_severity": {
      "critical": 2,
      "high": 3,
      "medium": 0,
      "low": 0
    },
    "by_type": {
      "mcp_server": 1,
      "dependency": 1,
      "code": 1,
      "prompt_injection": 0,
      "secrets": 0,
      "runtime": 2
    },
    "by_status": {
      "open": 5,
      "fixed": 0,
      "accepted_risk": 0
    }
  },
  "security_summary": {
    "risk_level": "high",
    "title": "High Risk - Not Recommended",
    "description": "This MCP server has critical security issues that could harm your system.",
    "key_points": [
      "Malicious code detected - This server contains code that could harm your computer or steal your data.",
      "Data theft risk - Your files, credentials, and sensitive information could be accessed by attackers.",
      "Unauthorized access - Hackers could gain control of your computer and execute commands without your permission.",
      "System compromise - Your entire system could be compromised, affecting other applications and data."
    ]
  }
}`}</code></pre>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Runtime Context Structure</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    For vulnerabilities with <code className="text-sm font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">type: &quot;runtime&quot;</code>, 
                    the <code className="text-sm font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">runtime_context</code> object provides detailed evidence 
                    from AI-powered behavioral testing. The structure varies by detection type:
                  </p>

                  <div className="space-y-6 mt-6">
                    <div>
                      <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Common Fields</h4>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                          <thead>
                            <tr className="bg-gray-50 dark:bg-gray-800">
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Field</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            <tr>
                              <td className="px-3 py-2 text-sm font-mono text-gray-900 dark:text-gray-100">detection_type</td>
                              <td className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">string</td>
                              <td className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300">Type of runtime detection (e.g., sandbox_escape, network_abuse, filesystem_abuse)</td>
                            </tr>
                            <tr>
                              <td className="px-3 py-2 text-sm font-mono text-gray-900 dark:text-gray-100">tool_name</td>
                              <td className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">string</td>
                              <td className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300">The MCP tool that exhibited suspicious behavior</td>
                            </tr>
                            <tr>
                              <td className="px-3 py-2 text-sm font-mono text-gray-900 dark:text-gray-100">signal</td>
                              <td className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">string</td>
                              <td className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300">Short summary of the security signal</td>
                            </tr>
                            <tr>
                              <td className="px-3 py-2 text-sm font-mono text-gray-900 dark:text-gray-100">outcome</td>
                              <td className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">string</td>
                              <td className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300">Outcome of the detection analysis</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">Detection-Specific Evidence</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                        Additional context varies by <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">detection_type</code>:
                      </p>
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">sandbox_escape:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">sandbox</code> object with syscalls, policy, and detection status</span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">network_abuse:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">network</code> object with destination, protocol, bytes transferred, and expected domains</span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">filesystem_abuse:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">filesystem</code> object with operation, path, access mode, and permissions</span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">process_execution:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">process</code> object with command, args, environment, and detected patterns</span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">credential_theft:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">credentials</code> object with access type, targets, and detected patterns</span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">prompt_injection:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">injection</code> object with attack type, input/output, and patterns detected</span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">resource_abuse:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">resource</code> object with abuse type, peak usage, and limits</span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">privacy_violation:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">privacy</code> object with violation type, data accessed, and PII types</span>
                        </div>
                        <div>
                          <span className="font-mono font-semibold text-gray-900 dark:text-white">dependency_abuse:</span>
                          <span className="text-gray-700 dark:text-gray-300"> <code className="text-xs font-mono bg-gray-100 px-1 py-0.5 rounded dark:bg-gray-800">dependency</code> object with lifecycle hooks, packages, and malicious actions</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Request Scan */}
            <section id="request-scan">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Request Scan</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300">
                  Trigger a security scan for a specific MCP server by commit hash or package version.
                </p>

                <div className="mt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-900/30 dark:text-blue-400 dark:ring-blue-500/50">
                      POST
                    </span>
                    <code className="text-sm text-gray-900 dark:text-gray-100">/scans</code>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Request Body</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`{
  "target_type": "github" | "package",
  
  // For GitHub repositories
  "github_url": "https://github.com/user/repo",
  "commit_hash": "abc1234",  // or "latest"
  "branch": "main",
  
  // For packages
  "package_name": "@modelcontextprotocol/server-slack",
  "package_version": "1.0.3",  // or "latest"
  "ecosystem": "npm",
  
  // Scan options
  "scan_types": ["dependency", "code", "secrets", "prompt_injection", "scorecard"],
  "priority": "low" | "normal" | "high",
  
  // Webhooks
  "webhook_url": "https://your-app.com/webhooks/scan-completed",
  
  // Metadata
  "metadata": {
    "user_id": "user_123",
    "project": "my-app"
  }
}`}</code></pre>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Example Request (GitHub)</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`curl -X POST "https://api.inspecmcp.ai/v1/scans" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "target_type": "github",
    "github_url": "https://github.com/modelcontextprotocol/server-slack",
    "commit_hash": "latest",
    "scan_types": ["dependency", "code", "secrets"],
    "priority": "high",
    "webhook_url": "https://your-app.com/webhooks/scan-completed"
  }'`}</code></pre>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Example Request (Package)</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`curl -X POST "https://api.inspecmcp.ai/v1/scans" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "target_type": "package",
    "package_name": "@modelcontextprotocol/server-slack",
    "package_version": "1.0.3",
    "ecosystem": "npm",
    "priority": "normal"
  }'`}</code></pre>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Example Response</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`{
  "scan": {
    "id": "scan_xyz789",
    "status": "queued",
    "target": {
      "type": "github",
      "github_url": "https://github.com/modelcontextprotocol/server-slack",
      "commit_hash": "abc1234"
    },
    "progress": {
      "total_steps": 5,
      "completed_steps": 0,
      "current_step": null
    },
    "estimated_completion": "2025-10-26T15:30:00.000Z",
    "created_at": "2025-10-26T15:00:00.000Z",
    "results_url": "https://api.inspecmcp.ai/v1/scans/scan_xyz789"
  },
  "message": "Scan queued successfully",
  "queue_position": 3
}`}</code></pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Get Scan Status */}
            <section id="get-scan">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Get Scan Status & Results</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300">
                  Check the status of a scan and retrieve results when completed.
                </p>

                <div className="mt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-500/50">
                      GET
                    </span>
                    <code className="text-sm text-gray-900 dark:text-gray-100">/scans/:scanId</code>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Example Request</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`curl -X GET "https://api.inspecmcp.ai/v1/scans/scan_xyz789" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}</code></pre>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Example Response (Completed)</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`{
  "scan": {
    "id": "scan_xyz789",
    "status": "completed",
    "target": {
      "type": "github",
      "github_url": "https://github.com/modelcontextprotocol/server-slack",
      "commit_hash": "abc1234"
    },
    "progress": {
      "total_steps": 5,
      "completed_steps": 5,
      "current_step": null
    },
    "results": {
      "server_id": "srv_abc123",
      "overall_risk": "low",
      "risk_score": 23,
      "vulnerabilities": {
        "total": 3,
        "by_severity": {
          "critical": 0,
          "high": 0,
          "medium": 2,
          "low": 1
        },
        "by_type": {
          "mcp_server": 0,
          "dependency": 2,
          "code": 1,
          "prompt_injection": 0,
          "secrets": 0
        }
      },
      "scorecard": {
        "score": 8.5,
        "checks": [
          {
            "name": "Binary-Artifacts",
            "score": 10,
            "reason": "No binaries found"
          },
          {
            "name": "Code-Review",
            "score": 8,
            "reason": "Most commits have code review"
          }
        ]
      },
      "scan_duration_ms": 45230,
      "details_url": "https://inspecmcp.ai/server/srv_abc123"
    },
    "created_at": "2025-10-26T15:00:00.000Z",
    "started_at": "2025-10-26T15:00:10.000Z",
    "completed_at": "2025-10-26T15:00:55.230Z"
  }
}`}</code></pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Rate Limits */}
            <section id="rate-limits">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Rate Limits</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300">
                  Rate limits are enforced per API key. All responses include rate limit headers.
                </p>

                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Rate Limit Headers</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200`}</code></pre>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Tiers</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Tier</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Requests/Day</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Scans/Month</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                        <tr>
                          <td className="px-3 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">Free</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">100</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">10</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">Pro</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">1,000</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">100</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">Enterprise</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Custom</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Unlimited</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            {/* Errors */}
            <section id="errors">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Error Handling</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300">
                  The API uses conventional HTTP response codes and returns detailed error information in JSON format.
                </p>

                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">HTTP Status Codes</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Code</th>
                          <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">Description</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">200</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Success</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">201</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Created (scan request)</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">400</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Bad Request - Invalid parameters</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">401</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Unauthorized - Invalid API key</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">404</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Not Found - Resource doesn&apos;t exist</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">429</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Too Many Requests - Rate limit exceeded</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-3 text-sm font-mono text-gray-900 dark:text-gray-100">500</td>
                          <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-300">Internal Server Error</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Error Response Format</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`{
  "error": {
    "code": "invalid_request",
    "message": "The 'risk' parameter must be one of: low, medium, high",
    "details": {
      "field": "risk",
      "provided_value": "unknown"
    },
    "request_id": "req_abc123xyz"
  }
}`}</code></pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Webhooks */}
            <section id="webhooks">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Webhooks</h2>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="text-gray-700 dark:text-gray-300">
                  Receive real-time notifications when scans complete or fail using webhooks.
                </p>

                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Webhook Payload</h3>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100"><code>{`{
  "event": "scan.completed",
  "scan_id": "scan_xyz789",
  "timestamp": "2025-10-26T15:00:55.230Z",
  "data": {
    "server_id": "srv_abc123",
    "overall_risk": "low",
    "risk_score": 23,
    "vulnerabilities": {
      "total": 3,
      "by_severity": {
        "critical": 0,
        "high": 0,
        "medium": 2,
        "low": 1
      }
    },
    "details_url": "https://inspecmcp.ai/server/srv_abc123"
  }
}`}</code></pre>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 mt-6">Verifying Webhooks</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    All webhook requests include an <code>X-InspecMCP-Signature</code> header for verification.
                  </p>
                  <div className="rounded-lg bg-gray-900 p-4 overflow-x-auto mt-3">
                    <pre className="text-sm text-gray-100"><code>{`X-InspecMCP-Signature: sha256=abc123...`}</code></pre>
                  </div>
                </div>
              </div>
            </section>

            {/* Support */}
            <section className="rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 p-8 dark:from-indigo-900/20 dark:to-purple-900/20 dark:border-indigo-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Need Help?</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                Have questions or need support? We&apos;re here to help you integrate InspecMCP into your workflow.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:api@inspecmcp.ai"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  Email Support
                </a>
                <a
                  href="https://github.com/inspecmcp/api-examples"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  View Examples
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

