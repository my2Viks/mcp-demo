import { notFound } from 'next/navigation'
import ServerDetailClient from './ServerDetailClient'
import mockData from '@/lib/mock-data.json'

// Force static generation
export const dynamic = 'force-static'

async function getServerDetails(id: string) {
  // Find server in mock data
  const server = mockData.servers.find(s => s.id === id)
  
  if (!server) return null

  return {
    id: server.id,
    name: server.name,
    githubUrl: server.githubUrl,
    stars: server.stars,
    forks: Math.floor(server.stars * 0.15), // Mock forks as 15% of stars
    watchers: Math.floor(server.stars * 0.08), // Mock watchers as 8% of stars
    isOfficial: server.isOfficial,
    lastScannedAt: server.lastScannedAt,
    overallRisk: server.overallRisk,
    licenseType: server.license,
    serverVersion: '1.0.0',
    githubCreatedAt: '2024-01-15T00:00:00Z',
    description: server.description,
    categories: server.categories || [],
    technologies: server.technologies || [],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    packages: server.packages.map((pkg: any) => ({
      packageVersion: {
        package: {
          name: pkg.name,
          ecosystem: pkg.ecosystem
        },
        version: pkg.version,
        vulnerabilities: pkg.epssScore ? [{
          vulnId: 'CVE-2024-0001',
          title: 'Security Vulnerability',
          description: 'Mock vulnerability for demo',
          severity: 'high',
          cvssScore: 7.5,
          epssScore: pkg.epssScore
        }] : []
      }
    })),
    vulnerabilities: server.vulnerabilities
  }
}

// Generate static params for all servers
export async function generateStaticParams() {
  const mockData = await import('@/lib/mock-data.json')
  return mockData.default.servers.map((server) => ({
    id: server.id,
  }))
}

export default async function ServerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const server = await getServerDetails(id)

  if (!server) {
    notFound()
  }

  return <ServerDetailClient server={server} />
}

