import BrowseClient from '@/app/browse/BrowseClient'
import mockData from '@/lib/mock-data.json'

// Force static generation - filters will be handled client-side
export const dynamic = 'force-static'

function formatTimeAgo(isoString: string): string {
  const date = new Date(isoString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 60) return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`
  if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`
  return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`
}

interface BrowsePageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function BrowsePage({ searchParams }: BrowsePageProps) {
  const params = await searchParams
  
  // Build filters from URL params
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filters: any = {}
  
  if (params.risk) {
    filters.riskLevels = Array.isArray(params.risk) ? params.risk : [params.risk]
  }
  
  if (params.official === 'true') {
    filters.onlyOfficial = true
  }
  
  if (params.search && typeof params.search === 'string') {
    filters.search = params.search
  }

  // Seeded shuffle function for consistent randomization
  function seededShuffle<T>(array: T[], seed: number): T[] {
    const arr = [...array]
    let currentIndex = arr.length
    let temporaryValue, randomIndex
    
    // Simple seeded random number generator
    const random = () => {
      const x = Math.sin(seed++) * 10000
      return x - Math.floor(x)
    }
    
    while (currentIndex !== 0) {
      randomIndex = Math.floor(random() * currentIndex)
      currentIndex -= 1
      temporaryValue = arr[currentIndex]
      arr[currentIndex] = arr[randomIndex]
      arr[randomIndex] = temporaryValue
    }
    
    return arr
  }

  // Filter mock data based on URL params
  let filteredServers = [...mockData.servers]
  
  // Shuffle servers for better visual distribution (consistent seed)
  filteredServers = seededShuffle(filteredServers, 42)
  
  if (filters.riskLevels) {
    filteredServers = filteredServers.filter(s => 
      filters.riskLevels.includes(s.overallRisk)
    )
  }
  
  if (filters.onlyOfficial) {
    filteredServers = filteredServers.filter(s => s.isOfficial)
  }
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filteredServers = filteredServers.filter(s => 
      s.name.toLowerCase().includes(searchLower) ||
      s.githubUrl.toLowerCase().includes(searchLower)
    )
  }

  // Transform to component format (first 20)
  const transformedServers = filteredServers.slice(0, 20).map(server => ({
    id: server.id,
    name: server.name,
    github_url: server.githubUrl,
    stars: server.stars,
    is_verified: server.isOfficial,
    verified_by: server.verifiedBy,
    last_scanned_at: formatTimeAgo(server.lastScannedAt),
    risk: server.overallRisk,
    license: server.license,
    vulnerabilities: server.vulnerabilities,
    description: server.description,
    categories: server.categories || [],
    technologies: server.technologies || []
  }))

  const pagination = {
    page: 1,
    pageSize: 20,
    totalCount: mockData.stats.totalServers,
    totalPages: Math.ceil(filteredServers.length / 20),
    hasMore: filteredServers.length > 20
  }

  return (
    <BrowseClient 
      initialServers={transformedServers} 
      initialFilters={filters}
      pagination={pagination}
    />
  )
}
