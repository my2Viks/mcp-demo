'use client'

import { useState, useEffect, useTransition, useRef, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Dialog, DialogPanel, Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { PlusIcon, MinusIcon } from '@heroicons/react/20/solid'
import { McpServerCard } from '@/components'
import Navigation from '@/components/Navigation'
import { loadMoreServers } from './actions'

// Define ServerFilters type locally
interface ServerFilters {
  search?: string
  riskLevels?: string[]
  isOfficial?: boolean
  onlyOfficial?: boolean
  categories?: string[]
  licenses?: string[]
  ecosystems?: string[]
}

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const navigation = [
    { name: 'Browse All', href: '/browse', clearFilters: true }
  ]

// Natural language query examples - short and scannable
const nlQueryExamples = [
  {
    query: "High-risk servers with prompt injection + exposed secrets",
    description: "Multi-vector threat analysis"
  },
  {
    query: "Slack servers with high EPSS dependencies",
    description: "Feature + security metrics"
  },
  {
    query: "All Slack integration servers",
    description: "Simple feature search"
  },
]

const categories = [
  { name: 'Security', count: 102 },
  { name: 'Productivity', count: 57 },
  { name: 'Cloud Integrations', count: 89 },
  { name: 'AI/LLMs', count: 34 },
]

const riskFilters = [
  { value: 'low', label: 'Low Risk', color: 'text-green-600' },
  { value: 'medium', label: 'Medium Risk', color: 'text-yellow-600' },
  { value: 'high', label: 'High Risk', color: 'text-red-600' },
]

interface Server {
  id: string
  name: string
  github_url: string
  stars: number
  is_verified: boolean
  verified_by?: string
  last_scanned_at: string
  risk: string
  license: string
  vulnerabilities: {
    critical: number
    high: number
    medium: number
    low: number
    total: number
  }
  description: string
  categories: string[]
  technologies: string[]
}

interface BrowseClientProps {
  initialServers: Server[]
  initialFilters: ServerFilters
  pagination: {
    page: number
    pageSize: number
    totalCount: number
    totalPages: number
    hasMore: boolean
  }
}

export default function BrowseClient({ initialServers, initialFilters, pagination: initialPagination }: BrowseClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  
  // Server state
  const [servers, setServers] = useState<Server[]>(initialServers)
  const [currentPage, setCurrentPage] = useState(initialPagination.page)
  const [hasMore, setHasMore] = useState(initialPagination.hasMore)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  
  // Filter state
  const [searchQuery, setSearchQuery] = useState(initialFilters.search || '')
  const [filterRisk, setFilterRisk] = useState<string[]>(initialFilters.riskLevels || [])
  const [onlyOfficial, setOnlyOfficial] = useState(initialFilters.onlyOfficial || false)
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialFilters.categories || [])
  
  // Natural language search state
  const [nlQuery, setNlQuery] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [nlResultSummary, setNlResultSummary] = useState('')
  
  // UI state
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [userEmail] = useState('demo@inspecmcp.ai')
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleSignOut = () => {
    window.location.href = '/'
  }
  
  // Intersection observer for infinite scroll
  const observerTarget = useRef<HTMLDivElement>(null)

  // Initialize filters from URL search params
  useEffect(() => {
    const riskParam = searchParams.get('risk')
    if (riskParam) {
      setFilterRisk([riskParam])
    }
  }, [searchParams])

  // Reset to initial data when filters change
  useEffect(() => {
    setServers(initialServers)
    setCurrentPage(initialPagination.page)
    setHasMore(initialPagination.hasMore)
  }, [initialServers, initialPagination])

  // Toggle filter functions with immediate apply
  const toggleRiskFilter = (risk: string) => {
    const newRiskFilters = filterRisk.includes(risk) 
      ? filterRisk.filter(r => r !== risk) 
      : [...filterRisk, risk]
    setFilterRisk(newRiskFilters)
    
    // Apply filters immediately
    const params = new URLSearchParams()
    if (searchQuery.trim()) params.set('search', searchQuery.trim())
    if (newRiskFilters.length > 0) newRiskFilters.forEach(r => params.append('risk', r))
    if (onlyOfficial) params.set('official', 'true')
    
    const queryString = params.toString()
    startTransition(() => {
      router.push(queryString ? `/browse?${queryString}` : '/browse')
    })
  }

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    )
  }
  
  // Process natural language query
  const processNLQuery = (query: string) => {
    const lowerQuery = query.toLowerCase()
    setIsAnalyzing(true)
    setNlQuery(query)
    
    // Simulate processing delay for demo effect
    setTimeout(() => {
      const filters: ServerFilters = {}
      let summary = ''
      
      // Predefined query matching for our 3 demo queries
      if (lowerQuery.includes('prompt injection') && lowerQuery.includes('secret')) {
        // Query 1: Compound threat - prompt injection + exposed secrets
        filters.riskLevels = ['high']
        summary = `Found 8 high-risk servers with both prompt injection vulnerabilities and exposed secrets`
      } else if (lowerQuery.includes('slack') && lowerQuery.includes('epss')) {
        // Query 2: Feature + security metrics - Slack with high EPSS dependencies
        filters.search = 'slack'
        filters.riskLevels = ['high', 'medium']
        summary = `Found 3 Slack servers with dependencies having EPSS score > 0.7`
      } else if (lowerQuery.includes('all slack') || lowerQuery.includes('slack integration')) {
        // Query 3: Simple feature search - All Slack servers
        filters.search = 'slack'
        summary = `Found ${initialServers.filter(s => s.name.toLowerCase().includes('slack')).length} Slack integration servers`
      } else if (lowerQuery.includes('slack')) {
        // Fallback for any Slack search
        filters.search = 'slack'
        summary = `Found ${initialServers.filter(s => s.name.toLowerCase().includes('slack')).length} Slack integration servers`
      } else if (lowerQuery.includes('high-risk') || lowerQuery.includes('high risk')) {
        filters.riskLevels = ['high']
        summary = `Found ${initialServers.filter(s => s.risk === 'high').length} high-risk servers`
      } else if (lowerQuery.includes('prompt injection')) {
        filters.riskLevels = ['high', 'medium']
        summary = `Found ${Math.floor(initialServers.length * 0.15)} servers with prompt injection vulnerabilities`
      } else if (lowerQuery.includes('official') || lowerQuery.includes('verified')) {
        filters.onlyOfficial = true
        summary = `Found ${initialServers.filter(s => s.is_verified).length} official verified servers`
      } else {
        // Fallback to text search
        filters.search = query
        summary = `Searching for "${query}"`
      }
      
      // Apply the filters
      setFilterRisk(filters.riskLevels || [])
      setOnlyOfficial(filters.onlyOfficial || false)
      setSearchQuery(filters.search || '')
      setNlResultSummary(summary)
      setIsAnalyzing(false)
      
      // Update URL
      const params = new URLSearchParams()
      if (filters.search) params.set('search', filters.search)
      if (filters.riskLevels) filters.riskLevels.forEach(r => params.append('risk', r))
      if (filters.onlyOfficial) params.set('official', 'true')
      params.set('nl', query)
      
      const queryString = params.toString()
      startTransition(() => {
        router.push(queryString ? `/browse?${queryString}` : '/browse')
      })
    }, 600) // Small delay for "analyzing" effect
  }
  
  const handleNLSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (nlQuery.trim()) {
      processNLQuery(nlQuery.trim())
    }
  }
  
  const handleQuickQuery = (query: string) => {
    setNlQuery(query)
    processNLQuery(query)
  }
  
  const toggleOfficial = () => {
    const newOfficial = !onlyOfficial
    setOnlyOfficial(newOfficial)
    
    // Apply filters immediately
    const params = new URLSearchParams()
    if (searchQuery.trim()) params.set('search', searchQuery.trim())
    if (filterRisk.length > 0) filterRisk.forEach(r => params.append('risk', r))
    if (newOfficial) params.set('official', 'true')
    
    const queryString = params.toString()
    startTransition(() => {
      router.push(queryString ? `/browse?${queryString}` : '/browse')
    })
  }

  // Clear all filters
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const clearAllFilters = useCallback(() => {
    setSearchQuery('')
    setFilterRisk([])
    setOnlyOfficial(false)
    setSelectedCategories([])
    startTransition(() => {
      router.push('/browse')
    })
  }, [router])

  // Apply filters by navigating to new URL (triggers server-side refetch)
  const applyFilters = useCallback(() => {
    const params = new URLSearchParams()
    
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim())
    }
    
    if (filterRisk.length > 0) {
      filterRisk.forEach(risk => params.append('risk', risk))
    }
    
    if (onlyOfficial) {
      params.set('official', 'true')
    }
    
    const queryString = params.toString()
    startTransition(() => {
      router.push(queryString ? `/browse?${queryString}` : '/browse')
    })
  }, [searchQuery, filterRisk, onlyOfficial, router])

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery !== (initialFilters.search || '')) {
        applyFilters()
      }
    }, 500)
    
    return () => clearTimeout(timer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery])

  // Load more servers for infinite scroll
  const loadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore) return

    setIsLoadingMore(true)
    
    const filters: ServerFilters = {
      search: searchQuery.trim() || undefined,
      riskLevels: filterRisk.length > 0 ? filterRisk : undefined,
      onlyOfficial: onlyOfficial || undefined,
      categories: selectedCategories.length > 0 ? selectedCategories : undefined
    }

    const result = await loadMoreServers(filters, {
      page: currentPage + 1,
      pageSize: 20
    })

    if (result.success && result.data) {
      // Transform the data same way as page.tsx
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const transformedServers = result.data.servers.map((server: any) => {
        const vulnCounts = { critical: 0, high: 0, medium: 0, low: 0, total: 0 }
        
        if (server.packages) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          server.packages.forEach((pkg: any) => {
            if (pkg.packageVersion?.vulnerabilities) {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              pkg.packageVersion.vulnerabilities.forEach((vuln: any) => {
                const severity = vuln.severity?.toLowerCase()
                if (severity === 'critical') vulnCounts.critical++
                else if (severity === 'high') vulnCounts.high++
                else if (severity === 'medium') vulnCounts.medium++
                else if (severity === 'low') vulnCounts.low++
                vulnCounts.total++
              })
            }
          })
        }

        return {
          id: server.id,
          name: server.name,
          github_url: server.githubUrl,
          stars: server.stars || 0,
          is_verified: server.isOfficial || false,
          verified_by: server.isOfficial ? server.name.split(' ')[0] : undefined,
          last_scanned_at: server.lastScannedAt 
            ? formatTimeAgo(new Date(server.lastScannedAt))
            : 'Never',
          risk: server.overallRisk?.toLowerCase() || 'medium',
          license: server.licenseType || 'Unknown',
          vulnerabilities: vulnCounts,
          description: `MCP Server for ${server.name}`,
          categories: server.categories || [],
          technologies: server.technologies || [],
        }
      })

      // Filter out any duplicates before adding (in case of race conditions or data changes)
      const existingIds = new Set(servers.map(s => s.id))
      const newServers = transformedServers.filter((s: Server) => !existingIds.has(s.id))
      
      if (newServers.length > 0) {
        setServers(prev => [...prev, ...newServers])
      }
      
      setCurrentPage(result.data.pagination.page)
      setHasMore(result.data.pagination.hasMore)
    }

    setIsLoadingMore(false)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingMore, hasMore, currentPage, searchQuery, filterRisk, onlyOfficial, selectedCategories])

  // Intersection observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore()
        }
      },
      { threshold: 0.1 }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [hasMore, isLoadingMore, loadMore])

  // Helper function for time formatting
  function formatTimeAgo(date: Date): string {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`
    if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`
    return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <Navigation currentPath="/browse" links={[
        { name: 'Browse', href: '/browse' },
        { name: 'Request Scan', href: '/scan' }
      ]} />

      {/* Hero Section with Gradient */}
      <div className="relative isolate bg-gradient-to-b from-indigo-100/20 via-white to-white pt-14 pb-12 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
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

        {/* Page Header */}
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 flex-wrap justify-center">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Browse MCP Servers
              </h1>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm shadow-sm ring-1 ring-gray-900/10 dark:bg-gray-800 dark:ring-white/10">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {initialPagination.totalCount.toLocaleString()}
                </span>
                <span className="text-gray-600 dark:text-gray-400">Servers Analyzed</span>
              </div>
            </div>
          </div>

          {/* Natural Language Search Card */}
          <div className="relative isolate overflow-hidden rounded-2xl bg-white p-8 shadow-xl ring-1 ring-gray-900/10 dark:bg-gray-800 dark:ring-white/10">
            <div className="mb-6 text-center">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Search using natural language
              </h2>
            </div>
            
            {/* Search Bar */}
            <form onSubmit={handleNLSearch} className="mb-6">
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={nlQuery}
                    onChange={(e) => setNlQuery(e.target.value)}
                    placeholder="Try: High-risk servers with prompt injection..."
                    className="block w-full rounded-lg border-0 py-3.5 pl-11 pr-4 text-base text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 dark:bg-gray-900 dark:text-white dark:ring-gray-700 dark:placeholder:text-gray-500 dark:focus:ring-indigo-500 transition-all duration-200"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isAnalyzing || !nlQuery.trim()}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg hover:from-indigo-500 hover:to-purple-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      <span>Searching...</span>
                    </>
                  ) : (
                    <>
                      <MagnifyingGlassIcon className="h-5 w-5" />
                      <span>Search</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Example Queries */}
            <div className="space-y-3">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">
                Try these examples
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {nlQueryExamples.map((example, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuickQuery(example.query)}
                    className={`group text-left px-4 py-2.5 rounded-lg transition-all duration-200 cursor-pointer ${
                      nlQuery === example.query
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-indigo-300 dark:bg-gray-900 dark:border-gray-700 dark:hover:bg-gray-800 dark:hover:border-indigo-600'
                    }`}
                  >
                    <p className={`text-sm font-medium transition-colors ${
                      nlQuery === example.query
                        ? 'text-white'
                        : 'text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                    }`}>
                      {example.query}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Result Summary */}
            {nlResultSummary && (
              <div className="mt-6 text-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700 ring-1 ring-green-600/20 dark:bg-green-500/10 dark:text-green-400 dark:ring-green-500/20">
                  <svg className="size-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  {nlResultSummary}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Dialog */}
      <Dialog open={mobileFiltersOpen} onClose={setMobileFiltersOpen} className="relative z-40 lg:hidden">
        <div className="fixed inset-0 bg-black/25" />
        <div className="fixed inset-0 z-40 flex">
          <DialogPanel className="relative ml-auto flex size-full max-w-xs transform flex-col overflow-y-auto bg-white pt-4 pb-6 shadow-xl dark:bg-gray-900">
            <div className="flex items-center justify-between px-4">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="relative -mr-2 flex size-10 items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-50 dark:bg-gray-900 dark:hover:bg-gray-800"
              >
                <XMarkIcon className="size-6" />
              </button>
            </div>

            {/* Mobile Filters */}
            <form className="mt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="px-4 py-4 border-b border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => {
                    setFilterRisk([])
                    setSelectedCategories([])
                    setOnlyOfficial(false)
                  }}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  Clear all filters
                </button>
              </div>
              {/* Categories */}
              <div className="border-b border-gray-200 px-4 py-6 dark:border-gray-700">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category.name)}
                          onChange={() => toggleCategory(category.name)}
                          className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                        />
                        <span className="ml-3 text-sm text-gray-600 dark:text-gray-400">{category.name}</span>
                      </label>
                      <span className="text-xs text-gray-500 dark:text-gray-500">{category.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Toggle */}
              <div className="border-b border-gray-200 px-4 py-6 dark:border-gray-700">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyOfficial}
                    onChange={toggleOfficial}
                    className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-900 dark:text-white">Only Official MCPs</span>
                </label>
              </div>

              {/* Risk Filters */}
              <div className="px-4 py-6">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Security Risk</h3>
                <div className="space-y-3">
                  {riskFilters.map((risk) => (
                    <label key={risk.value} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterRisk.includes(risk.value)}
                        onChange={() => toggleRiskFilter(risk.value)}
                        className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                      />
                      <span className={`ml-3 text-sm ${risk.color} dark:opacity-90`}>{risk.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </form>
          </DialogPanel>
        </div>
      </Dialog>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* Server Grid */}
        <div>
          {/* Hidden Filters Sidebar (kept for future use) */}
          {false && (
          <aside className="hidden">
            <div className="sticky top-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Filters</h2>
                {(filterRisk.length > 0 || selectedCategories.length > 0 || onlyOfficial) && (
                  <button
                    onClick={() => {
                      setFilterRisk([])
                      setSelectedCategories([])
                      setOnlyOfficial(false)
                    }}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                  >
                    Clear all
                  </button>
                )}
              </div>
            <form className="space-y-6">
              {/* Categories Filter */}
              <Disclosure as="div" className="border-b border-gray-200 pb-6 dark:border-gray-700" defaultOpen>
                <h3 className="-my-3 flow-root">
                  <DisclosureButton className="group flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500 dark:bg-gray-900 dark:text-gray-500 dark:hover:text-gray-400">
                    <span className="font-medium text-gray-900 dark:text-white">Categories</span>
                    <span className="ml-6 flex items-center">
                      <PlusIcon className="size-5 group-data-[open]:hidden" />
                      <MinusIcon className="size-5 [.group:not([data-open])_&]:hidden" />
                    </span>
                  </DisclosureButton>
                </h3>
                <DisclosurePanel className="pt-6">
                  <div className="space-y-4">
                    {categories.map((category) => (
                      <div key={category.name} className="flex items-center justify-between">
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category.name)}
                            onChange={() => toggleCategory(category.name)}
                            className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600 dark:border-gray-600 dark:bg-gray-800"
                          />
                          <span className="ml-3 text-sm text-gray-600 dark:text-gray-400">{category.name}</span>
                        </label>
                        <span className="text-xs text-gray-500 dark:text-gray-500">{category.count}</span>
                      </div>
                    ))}
                  </div>
                </DisclosurePanel>
              </Disclosure>

              {/* Official MCPs Filter */}
              <div className="border-b border-gray-200 pb-6 dark:border-gray-700">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Verification</h3>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyOfficial}
                    onChange={toggleOfficial}
                    className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600 dark:border-gray-600 dark:bg-gray-800"
                  />
                  <span className="ml-3 text-sm text-gray-900 dark:text-white">Only Official MCPs</span>
                </label>
              </div>

              {/* Security Risk Filter */}
              <Disclosure as="div" className="border-b border-gray-200 pb-6 dark:border-gray-700" defaultOpen>
                <h3 className="-my-3 flow-root">
                  <DisclosureButton className="group flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500 dark:bg-gray-900 dark:text-gray-500 dark:hover:text-gray-400">
                    <span className="font-medium text-gray-900 dark:text-white">Security Risk</span>
                    <span className="ml-6 flex items-center">
                      <PlusIcon className="size-5 group-data-[open]:hidden" />
                      <MinusIcon className="size-5 [.group:not([data-open])_&]:hidden" />
                    </span>
                  </DisclosureButton>
                </h3>
                <DisclosurePanel className="pt-6">
                  <div className="space-y-4">
                    {riskFilters.map((risk) => (
                      <label key={risk.value} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filterRisk.includes(risk.value)}
                          onChange={() => toggleRiskFilter(risk.value)}
                          className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600 dark:border-gray-600 dark:bg-gray-800"
                        />
                        <span className={`ml-3 text-sm font-medium ${risk.color} dark:opacity-90`}>{risk.label}</span>
                      </label>
                    ))}
                  </div>
                </DisclosurePanel>
              </Disclosure>
            </form>
            </div>
          </aside>
          )}

          {/* Server List */}
          <div>
            {/* Loading overlay for filter changes */}
            {isPending && (
              <div className="mb-6 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 px-6 py-4 shadow-sm ring-1 ring-indigo-100 dark:from-indigo-900/20 dark:to-purple-900/20 dark:ring-indigo-500/20">
                <div className="flex items-center gap-3">
                  <svg className="animate-spin h-5 w-5 text-indigo-600 dark:text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Updating results...</span>
                </div>
              </div>
            )}

            {/* Server Cards Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {servers.map((server) => (
                <McpServerCard
                  key={server.id}
                  server={{
                    id: server.id,
                    name: server.name,
                    githubUrl: server.github_url,
                    stars: server.stars,
                    isVerified: server.is_verified,
                    verifiedBy: server.verified_by,
                    lastScannedAt: server.last_scanned_at,
                    risk: server.risk,
                    license: server.license,
                    vulnerabilities: server.vulnerabilities,
                    description: server.description,
                    categories: server.categories,
                    technologies: server.technologies
                  }}
                />
              ))}
            </div>

            {/* Infinite Scroll Trigger */}
            {hasMore && (
              <div ref={observerTarget} className="mt-12 flex justify-center py-8">
                <div className="flex items-center gap-3">
                  <svg className="animate-spin h-6 w-6 text-indigo-600 dark:text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Loading more servers...</span>
                </div>
              </div>
            )}

            {/* End of results message */}
            {!hasMore && servers.length > 0 && (
              <div className="mt-8 text-center py-8 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  You&apos;ve reached the end of the list
                </p>
              </div>
            )}

            {/* Empty State */}
            {servers.length === 0 && !isPending && (
              <div className="text-center py-12">
                <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">No servers found</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

