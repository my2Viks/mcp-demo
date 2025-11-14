// Client-side filtering function (no server actions for static export)
import mockData from '@/lib/mock-data.json'

interface ServerFilters {
  search?: string
  riskLevels?: string[]
  onlyOfficial?: boolean
  categories?: string[]
}

interface PaginationParams {
  page: number
  pageSize: number
}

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

/**
 * Client-side function to load more servers with filters
 * Called from client component for infinite scroll
 */
export function loadMoreServers(
  filters: ServerFilters,
  pagination: PaginationParams
) {
  try {
    // Filter mock data
    let filteredServers = [...mockData.servers]
    
    if (filters.riskLevels) {
      filteredServers = filteredServers.filter(s => 
        filters.riskLevels!.includes(s.overallRisk)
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

    // Paginate
    const start = (pagination.page - 1) * pagination.pageSize
    const end = start + pagination.pageSize
    const paginatedServers = filteredServers.slice(start, end)

    // Transform to component format
    const transformedServers = paginatedServers.map(server => ({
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

    return {
      success: true,
      data: {
        servers: transformedServers,
        pagination: {
          page: pagination.page,
          pageSize: pagination.pageSize,
          totalCount: filteredServers.length,
          totalPages: Math.ceil(filteredServers.length / pagination.pageSize),
          hasMore: end < filteredServers.length
        }
      }
    }
  } catch (error) {
    console.error('Error loading servers:', error)
    return {
      success: false,
      error: 'Failed to load servers'
    }
  }
}

