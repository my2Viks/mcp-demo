import NewHomeClient from '@/app/HomeClient'
import mockData from '@/lib/mock-data.json'

// Format number with commas
function formatNumber(num: number): string {
  return num.toLocaleString()
}

function formatTimeAgo(isoString: string): string {
  const date = new Date(isoString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffHours / 24)
  
  if (diffDays > 0) {
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
  }
  return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`
}

export default async function Home() {
  // Format the stats from mock data
  const stats = {
    totalServers: formatNumber(mockData.stats.totalServers),
    highRiskCount: formatNumber(mockData.stats.highRiskCount),
    mediumRiskCount: formatNumber(mockData.stats.mediumRiskCount), 
    lowRiskCount: formatNumber(mockData.stats.lowRiskCount)
  }

  // Get recent servers (first 12)
  const recentServers = mockData.servers.slice(0, 12).map(server => ({
    id: server.id,
    name: server.name,
    githubUrl: server.githubUrl,
    serverVersion: '1.0.0',
    overallRisk: server.overallRisk,
    isOfficial: server.isOfficial,
    createdAt: server.lastScannedAt,
    lastScannedAt: formatTimeAgo(server.lastScannedAt)
  }))

  return <NewHomeClient stats={stats} recentServers={recentServers} />
}

