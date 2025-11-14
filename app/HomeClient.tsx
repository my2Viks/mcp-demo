'use client'

import { useState, useEffect } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid'
import Link from 'next/link'
import { McpServerCard } from '@/components'
import PublicHeader from '@/components/PublicHeader'

interface RecentServer {
  id: string
  name: string
  githubUrl: string
  serverVersion: string | null
  overallRisk: string | null
  isOfficial: boolean
  createdAt: string
  lastScannedAt: string | null
  categories?: string[]
  technologies?: string[]
}

interface NewHomeClientProps {
  stats?: {
    totalServers: string
    highRiskCount: string
    mediumRiskCount: string
    lowRiskCount: string
  }
  recentServers?: RecentServer[]
}

export default function NewHomeClient({ stats, recentServers }: NewHomeClientProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  // Helper functions
  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffHours / 24)

    if (diffHours < 1) return 'Added just now'
    if (diffHours < 24) return `Added ${diffHours} hour${diffHours === 1 ? '' : 's'} ago`
    if (diffDays < 7) return `Added ${diffDays} day${diffDays === 1 ? '' : 's'} ago`
    return `Added ${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) === 1 ? '' : 's'} ago`
  }

  // Carousel functions
  const serversPerSlide = 3
  const totalSlides = recentServers ? Math.ceil(recentServers.length / serversPerSlide) : 0
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }
  
  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  // Auto-loop functionality with pause on hover
  useEffect(() => {
    if (totalSlides <= 1 || isHovered) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [totalSlides, isHovered])

  // Use provided stats or fallback to mock data
  const displayStats = stats || {
    totalServers: '1,247',
    highRiskCount: '88',
    mediumRiskCount: '312',
    lowRiskCount: '847',
  }


  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Header */}
      <PublicHeader 
        currentPath="/"
      />

      {/* Hero Section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-indigo-100/20 via-white to-white pt-14 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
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
        
        <div className="mx-auto max-w-7xl px-6 pt-10 pb-24 sm:pb-32 lg:px-8 lg:pt-32 lg:pb-40">
          <div className="mx-auto max-w-3xl text-center">
            {/* FREE Badge - Super Prominent */}
            <div className="mb-6 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-50 to-emerald-50 px-5 py-2 ring-2 ring-green-500/20 dark:from-green-900/20 dark:to-emerald-900/20 dark:ring-green-500/30">
                <svg className="size-5 text-green-600 dark:text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
                <span className="text-base font-bold text-green-700 dark:text-green-300">
                  100% Free Registry
                </span>
              </div>
        </div>
            <h1 className="text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl dark:text-white">
              Security intelligence for every{' '}
              <span className="text-indigo-600 dark:text-indigo-400">MCP server</span>
            </h1>
            <p className="mt-8 text-xl/8 text-balance text-gray-600 dark:text-gray-400">
              Browse 23,847+ analyzed servers with detailed security insights—static analysis, runtime testing, and vulnerability tracking. Always free.
            </p>

            {/* CTA Button */}
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/browse"
                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Browse MCPs
              </Link>
              <Link href="/docs/api" className="text-sm/6 font-semibold text-gray-900 dark:text-white">
                View documentation <span aria-hidden="true">→</span>
              </Link>
              </div>

            {/* Server Count Stats - Prominent */}
            <div className="mt-12 flex flex-col items-center justify-center gap-6">
              <div className="relative">
                <div className="absolute inset-0 -z-10 blur-2xl opacity-20">
                  <div className="h-24 w-64 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600" />
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 px-8 py-6 shadow-xl ring-1 ring-indigo-100 dark:from-indigo-900/20 dark:to-purple-900/20 dark:ring-indigo-500/20">
                  <div className="flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-lg">
                      <svg className="size-7 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-purple-400">
                        {displayStats.totalServers}+
                      </div>
                      <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        MCP Servers Analyzed
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-x-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                <svg className="size-5 text-green-600 dark:text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
                Static + Runtime Analysis
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%+3rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-purple-100 to-indigo-100 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem] dark:from-purple-900 dark:to-indigo-900 dark:opacity-20"
          />
        </div>
      </div>

      {/* Product Section */}
      <div id="product" className="bg-white py-24 sm:py-32 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base/7 font-semibold text-indigo-600 dark:text-indigo-400">
              Product
            </h2>
            <p className="mt-2 text-balance text-4xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Comprehensive Security Assessment
            </p>
            <p className="mt-6 text-pretty text-lg/8 text-gray-600 dark:text-gray-400">
              Know the risks before you integrate. Every server is analyzed for vulnerabilities and malicious behavior that could compromise your data, credentials, or systems
            </p>
          </div>

          {/* Assessment Cards */}
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-2">
              {/* Static Analysis Card */}
              <div className="relative isolate overflow-hidden rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-900/10 dark:bg-gray-800 dark:ring-white/10">
                <div className="flex items-center gap-x-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-indigo-600 shadow-lg">
                    <svg className="size-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Static Code Analysis</h3>
                </div>
                <p className="mt-6 text-base/7 text-gray-600 dark:text-gray-400">
                  Scans source code for known vulnerabilities in dependencies, exposed credentials, and exploitable weaknesses that could compromise your data or systems.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-x-1.5 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                    <svg className="size-1.5 fill-indigo-600" viewBox="0 0 6 6"><circle cx={3} cy={3} r={3} /></svg>
                    Dependency CVEs
                  </span>
                  <span className="inline-flex items-center gap-x-1.5 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                    <svg className="size-1.5 fill-indigo-600" viewBox="0 0 6 6"><circle cx={3} cy={3} r={3} /></svg>
                    Exposed Secrets
                  </span>
                  <span className="inline-flex items-center gap-x-1.5 rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                    <svg className="size-1.5 fill-indigo-600" viewBox="0 0 6 6"><circle cx={3} cy={3} r={3} /></svg>
                    Code Vulnerabilities
                  </span>
                </div>
              </div>

              {/* Runtime Testing Card */}
              <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 p-8 shadow-xl ring-1 ring-purple-900/10 dark:from-purple-900/20 dark:to-indigo-900/20 dark:ring-purple-500/20">
                <div className="flex items-center gap-x-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 shadow-lg">
                    <svg className="size-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">AI-Powered Runtime Testing</h3>
                </div>
                <p className="mt-6 text-base/7 text-gray-700 dark:text-gray-300">
                  AI agents actually run each server to catch malicious behavior—like unauthorized data access, credential theft, or sandbox escapes—that static scans can&apos;t detect.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-x-1.5 rounded-md bg-white/80 px-2.5 py-1 text-xs font-medium text-purple-700 ring-1 ring-inset ring-purple-700/10 dark:bg-purple-900/40 dark:text-purple-300 dark:ring-purple-500/30">
                    <svg className="size-1.5 fill-purple-600 dark:fill-purple-400" viewBox="0 0 6 6"><circle cx={3} cy={3} r={3} /></svg>
                    Data Exfiltration
                  </span>
                  <span className="inline-flex items-center gap-x-1.5 rounded-md bg-white/80 px-2.5 py-1 text-xs font-medium text-purple-700 ring-1 ring-inset ring-purple-700/10 dark:bg-purple-900/40 dark:text-purple-300 dark:ring-purple-500/30">
                    <svg className="size-1.5 fill-purple-600 dark:fill-purple-400" viewBox="0 0 6 6"><circle cx={3} cy={3} r={3} /></svg>
                    Credential Theft
                  </span>
                  <span className="inline-flex items-center gap-x-1.5 rounded-md bg-white/80 px-2.5 py-1 text-xs font-medium text-purple-700 ring-1 ring-inset ring-purple-700/10 dark:bg-purple-900/40 dark:text-purple-300 dark:ring-purple-500/30">
                    <svg className="size-1.5 fill-purple-600 dark:fill-purple-400" viewBox="0 0 6 6"><circle cx={3} cy={3} r={3} /></svg>
                    Malicious Actions
                  </span>
                </div>
              </div>
            </dl>
          </div>

          {/* Access Points */}
          <div className="mx-auto mt-32 max-w-2xl lg:text-center">
            <h2 className="text-base/7 font-semibold text-indigo-600 dark:text-indigo-400">
              Access
            </h2>
            <p className="mt-2 text-balance text-3xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Discover, verify, and integrate
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-4">
              {/* Web Registry */}
              <div className="flex flex-col items-center text-center">
                <div className="rounded-lg bg-indigo-600 p-2 shadow-lg ring-1 ring-indigo-600/10">
                  <svg className="size-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
                  </svg>
                </div>
                <dt className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                  Web Registry
                </dt>
                <dd className="mt-2 text-base/7 text-gray-600 dark:text-gray-400">
                  Discover MCP servers, see security at a glance, dive into details
                </dd>
              </div>

              {/* REST API */}
              <div className="flex flex-col items-center text-center">
                <div className="rounded-lg bg-green-600 p-2 shadow-lg ring-1 ring-green-600/10">
                  <svg className="size-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                  </svg>
                </div>
                <dt className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                  REST API
                </dt>
                <dd className="mt-2 text-base/7 text-gray-600 dark:text-gray-400">
                  Embed security in CI/CD to block risky servers
                </dd>
              </div>

              {/* MCP Server */}
              <div className="flex flex-col items-center text-center">
                <div className="rounded-lg bg-purple-600 p-2 shadow-lg ring-1 ring-purple-600/10">
                  <svg className="size-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                  </svg>
                </div>
                <dt className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                  InspecMCP MCP Server
                </dt>
                <dd className="mt-2 text-base/7 text-gray-600 dark:text-gray-400">
                  Use any MCP client to discover servers, check vulnerabilities, and get safe recommendations
                </dd>
              </div>

              {/* Request Scans */}
              <div className="flex flex-col items-center text-center">
                <div className="rounded-lg bg-red-600 p-2 shadow-lg ring-1 ring-red-600/10">
                  <svg className="size-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                  </svg>
                </div>
                <dt className="mt-4 text-base font-semibold text-gray-900 dark:text-white">
                  On-Demand Scans
                </dt>
                <dd className="mt-2 text-base/7 text-gray-600 dark:text-gray-400">
                  Request scans of MCP servers by GitHub code commit hash or a package version
                </dd>
              </div>
    </dl>
  </div>
</div>
      </div>

      {/* Recent Additions Section */}
      <div className="bg-white py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <div className="flex items-center gap-x-3">
              <h2 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
                Recent Additions
              </h2>
            </div>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
              Latest MCP servers added to the registry
            </p>
          </div>

          {/* Server Cards Carousel */}
          <div 
            className="relative mx-auto mt-10 max-w-7xl group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {recentServers && recentServers.length > 0 ? (
              <>
                {/* Carousel Container */}
                <div className="overflow-hidden rounded-xl pb-2">
                  <div 
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                      <div key={slideIndex} className="w-full flex-shrink-0 py-2">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 px-2">
                          {recentServers
                            .slice(slideIndex * serversPerSlide, (slideIndex + 1) * serversPerSlide)
                            .map((server) => (
                              <McpServerCard
                                key={server.id}
                                server={{
                                  id: server.id,
                                  name: server.name,
                                  githubUrl: server.githubUrl,
                                  stars: 0, // Homepage doesn't have stars data - could be enhanced
                                  isVerified: server.isOfficial,
                                  verifiedBy: server.isOfficial ? 'MCP Registry' : undefined,
                                  lastScannedAt: formatTimeAgo(server.createdAt),
                                  risk: server.overallRisk || 'medium',
                                  license: 'Unknown',
                                  vulnerabilities: {
                                    critical: 0,
                                    high: 0,
                                    medium: 0,
                                    low: 0,
                                    total: 0
                                  }, // Homepage doesn't have vulnerability data - could be enhanced
                                  description: `MCP server for ${server.name.replace(/MCP Server/gi, '').trim()}`,
                                  categories: server.categories || [],
                                  technologies: server.technologies || []
                                }}
                              />
                            ))}
                  </div>
                </div>
                    ))}
                  </div>
                </div>

                {/* Navigation Controls */}
                {totalSlides > 1 && (
                  <div className="flex items-center justify-center mt-8 space-x-8">
                    {/* Previous Button */}
                    <button
                      onClick={prevSlide}
                      className="flex items-center justify-center w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg ring-1 ring-gray-200/50 hover:bg-white hover:scale-105 transition-all duration-200 dark:bg-gray-800/80 dark:ring-gray-700/50 dark:hover:bg-gray-800"
                      aria-label="Previous servers"
                    >
                      <ChevronLeftIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                    </button>

                    {/* Slide Indicators */}
                    <div className="flex space-x-3">
                      {Array.from({ length: totalSlides }).map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentSlide
                              ? 'bg-indigo-600 dark:bg-indigo-500 scale-125'
                              : 'bg-gray-300 hover:bg-gray-400 hover:scale-110 dark:bg-gray-600 dark:hover:bg-gray-500'
                          }`}
                          aria-label={`Go to slide ${index + 1}`}
                        />
                      ))}
              </div>

                    {/* Next Button */}
                    <button
                      onClick={nextSlide}
                      className="flex items-center justify-center w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg ring-1 ring-gray-200/50 hover:bg-white hover:scale-105 transition-all duration-200 dark:bg-gray-800/80 dark:ring-gray-700/50 dark:hover:bg-gray-800"
                      aria-label="Next servers"
                    >
                      <ChevronRightIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                    </button>
                  </div>
                )}
              </>
            ) : (
              // Fallback content if no recent servers
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">No recent servers available</p>
              </div>
            )}
            </div>

          {/* View All Button */}
          <div className="mt-10 flex items-center justify-center">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              View All Servers
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Partners Section */}
      <div id="partners" className="bg-white py-24 sm:py-32 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">
              Partner with us
            </h2>
            <p className="mt-2 text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl dark:text-white">
              Protect your customers from malicious MCP servers
            </p>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              AI IDEs, agent platforms, and no-code tools are integrating MCP. We provide the security layer to protect your users and unlock enterprise revenue.
              </p>
            </div>

          {/* Partner value props */}
          <div className="mx-auto mt-16 max-w-2xl lg:max-w-none">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3">
              <div className="flex flex-col">
                <dt className="text-lg font-semibold text-gray-900 dark:text-white">
                  Security intelligence API
                </dt>
                <dd className="mt-4 text-base text-gray-600 dark:text-gray-400">
                  Surface vulnerability data and risk levels in your marketplace. Show risk badges, warn users about specific CVEs and runtime threats, or block high-risk servers.
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-lg font-semibold text-gray-900 dark:text-white">
                  Win enterprise customers
                </dt>
                <dd className="mt-4 text-base text-gray-600 dark:text-gray-400">
                  Banks and healthcare require security guarantees. Offer InspecMCP-powered MCP security to differentiate from competitors and close enterprise deals.
                </dd>
                    </div>
              <div className="flex flex-col">
                <dt className="text-lg font-semibold text-gray-900 dark:text-white">
                  White-label ready
                  </dt>
                <dd className="mt-4 text-base text-gray-600 dark:text-gray-400">
                  Deploy as your own branded security layer or co-branded with InspecMCP. Revenue share and co-marketing opportunities available.
                </dd>
                </div>
            </dl>
          </div>

          {/* CTA */}
          <div className="mt-16 flex justify-center">
            <a
              href="mailto:partners@inspecmcp.ai"
              className="rounded-lg px-6 py-3 text-sm font-semibold text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300 dark:text-indigo-400 dark:ring-white/10 dark:hover:ring-white/20"
            >
              Discuss partnership →
            </a>
          </div>
        </div>
      </div>

    </div>
  )
}

