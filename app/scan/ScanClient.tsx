'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { 
  MagnifyingGlassCircleIcon, 
  ClockIcon, 
  CheckCircleIcon, 
  XCircleIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  ChevronRightIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'
import { ShieldCheckIcon } from '@heroicons/react/24/solid'
import Link from 'next/link'

type ScanTargetType = 'github' | 'package' | 'commit'
type ScanStatus = 'queued' | 'in_progress' | 'completed' | 'failed'

interface ScanRequest {
  id: string
  targetType: ScanTargetType
  identifier: string
  status: ScanStatus
  createdAt: string
  completedAt?: string
  estimatedCompletion?: string
  serverName?: string
  serverId?: string
  results?: {
    riskLevel: 'low' | 'medium' | 'high'
    totalVulnerabilities: number
    criticalCount: number
    highCount: number
    mediumCount: number
    lowCount: number
  }
  error?: string
}

// Mock data for historical scans
const mockScans: ScanRequest[] = [
  {
    id: 'scan_001',
    targetType: 'github',
    identifier: 'https://github.com/modelcontextprotocol/servers',
    status: 'completed',
    createdAt: '2025-10-27T10:30:00.000Z',
    completedAt: '2025-10-27T10:35:23.000Z',
    serverName: '@modelcontextprotocol/server-slack',
    serverId: '1',
    results: {
      riskLevel: 'low',
      totalVulnerabilities: 2,
      criticalCount: 0,
      highCount: 0,
      mediumCount: 1,
      lowCount: 1
    }
  },
  {
    id: 'scan_002',
    targetType: 'package',
    identifier: '@modelcontextprotocol/server-github@1.2.0',
    status: 'completed',
    createdAt: '2025-10-26T14:20:00.000Z',
    completedAt: '2025-10-26T14:24:45.000Z',
    serverName: '@modelcontextprotocol/server-github',
    serverId: '2',
    results: {
      riskLevel: 'high',
      totalVulnerabilities: 8,
      criticalCount: 1,
      highCount: 3,
      mediumCount: 3,
      lowCount: 1
    }
  },
  {
    id: 'scan_003',
    targetType: 'github',
    identifier: 'https://github.com/user/custom-mcp-server',
    status: 'in_progress',
    createdAt: '2025-10-28T09:15:00.000Z',
    estimatedCompletion: '2025-10-28T09:20:00.000Z',
    serverName: 'custom-mcp-server'
  },
  {
    id: 'scan_004',
    targetType: 'commit',
    identifier: 'abc1234def5678',
    status: 'queued',
    createdAt: '2025-10-28T09:45:00.000Z',
    estimatedCompletion: '2025-10-28T09:52:00.000Z',
    serverName: 'experimental-server'
  },
  {
    id: 'scan_005',
    targetType: 'github',
    identifier: 'https://github.com/user/broken-repo',
    status: 'failed',
    createdAt: '2025-10-25T16:00:00.000Z',
    completedAt: '2025-10-25T16:02:15.000Z',
    serverName: 'broken-repo',
    error: 'Repository not found or access denied'
  }
]

export default function ScanClient() {
  const [targetType, setTargetType] = useState<ScanTargetType>('github')
  const [identifier, setIdentifier] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [scans, setScans] = useState<ScanRequest[]>(mockScans)
  const [filterStatus, setFilterStatus] = useState<ScanStatus | 'all'>('all')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!identifier.trim()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const newScan: ScanRequest = {
      id: `scan_${Date.now()}`,
      targetType,
      identifier: identifier.trim(),
      status: 'queued',
      createdAt: new Date().toISOString(),
      estimatedCompletion: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      serverName: identifier.split('/').pop()?.replace('.git', '') || 'Unknown'
    }

    setScans([newScan, ...scans])
    setIdentifier('')
    setIsSubmitting(false)
  }

  const getStatusIcon = (status: ScanStatus) => {
    switch (status) {
      case 'queued':
        return <ClockIcon className="size-5 text-gray-400" />
      case 'in_progress':
        return <ArrowPathIcon className="size-5 text-blue-500 animate-spin" />
      case 'completed':
        return <CheckCircleIcon className="size-5 text-green-500" />
      case 'failed':
        return <XCircleIcon className="size-5 text-red-500" />
    }
  }

  const getStatusBadge = (status: ScanStatus) => {
    const styles = {
      queued: 'bg-gray-100 text-gray-700 ring-gray-600/20 dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-500/20',
      in_progress: 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-900/30 dark:text-blue-400 dark:ring-blue-500/20',
      completed: 'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-500/20',
      failed: 'bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-500/20'
    }

    const labels = {
      queued: 'Queued',
      in_progress: 'In Progress',
      completed: 'Completed',
      failed: 'Failed'
    }

    return (
      <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}>
        {getStatusIcon(status)}
        {labels[status]}
      </span>
    )
  }

  const getRiskBadge = (riskLevel: 'low' | 'medium' | 'high') => {
    const styles = {
      low: 'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-500/20',
      medium: 'bg-yellow-50 text-yellow-700 ring-yellow-600/20 dark:bg-yellow-900/30 dark:text-yellow-400 dark:ring-yellow-500/20',
      high: 'bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-500/20'
    }

    return (
      <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${styles[riskLevel]}`}>
        <ShieldCheckIcon className="size-3" />
        {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
      </span>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const getPlaceholder = () => {
    switch (targetType) {
      case 'github':
        return 'https://github.com/username/repository'
      case 'package':
        return '@modelcontextprotocol/server-name@1.0.0'
      case 'commit':
        return 'abc1234def5678'
    }
  }

  const filteredScans = filterStatus === 'all' 
    ? scans 
    : scans.filter(scan => scan.status === filterStatus)

  const statusCounts = {
    all: scans.length,
    queued: scans.filter(s => s.status === 'queued').length,
    in_progress: scans.filter(s => s.status === 'in_progress').length,
    completed: scans.filter(s => s.status === 'completed').length,
    failed: scans.filter(s => s.status === 'failed').length
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navigation currentPath="/scan" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Scan Request Form */}
        <div className="mb-8 relative isolate overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gray-900/5 dark:bg-gray-800 dark:ring-white/10">
          <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 px-8 py-6">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-indigo-600 shadow-lg dark:bg-indigo-500">
                <MagnifyingGlassCircleIcon className="size-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Request Security Scan</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                  Get comprehensive security analysis for any MCP server
                </p>
              </div>
            </div>
          </div>

          <div className="px-8 py-6">

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Target Type Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
                Scan Target Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setTargetType('github')}
                  className={`rounded-xl border-2 px-4 py-3.5 text-sm font-medium transition-all cursor-pointer ${
                    targetType === 'github'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm dark:border-indigo-500 dark:bg-indigo-900/30 dark:text-indigo-300'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="font-bold">GitHub URL</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Repository link</div>
                </button>
                <button
                  type="button"
                  onClick={() => setTargetType('package')}
                  className={`rounded-xl border-2 px-4 py-3.5 text-sm font-medium transition-all cursor-pointer ${
                    targetType === 'package'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm dark:border-indigo-500 dark:bg-indigo-900/30 dark:text-indigo-300'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="font-bold">Package</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">npm package@version</div>
                </button>
                <button
                  type="button"
                  onClick={() => setTargetType('commit')}
                  className={`rounded-xl border-2 px-4 py-3.5 text-sm font-medium transition-all cursor-pointer ${
                    targetType === 'commit'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm dark:border-indigo-500 dark:bg-indigo-900/30 dark:text-indigo-300'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="font-bold">Commit Hash</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Specific commit</div>
                </button>
              </div>
            </div>

            {/* Identifier Input */}
            <div>
              <label htmlFor="identifier" className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
                {targetType === 'github' && 'GitHub Repository URL'}
                {targetType === 'package' && 'Package Name & Version'}
                {targetType === 'commit' && 'Commit Hash'}
              </label>
              <input
                type="text"
                id="identifier"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={getPlaceholder()}
                className="block w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
                required
              />
            </div>

            {/* Info Box */}
            <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-5 ring-1 ring-blue-100 dark:from-blue-900/20 dark:to-indigo-900/20 dark:ring-blue-500/20">
              <div className="flex gap-3">
                <InformationCircleIcon className="size-6 shrink-0 text-blue-600 dark:text-blue-400" />
                <div className="text-sm text-blue-900 dark:text-blue-100">
                  <p className="font-bold mb-2">What happens during a scan?</p>
                  <ul className="space-y-1.5 text-sm leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
                      <span>Static code analysis for vulnerabilities and secrets</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
                      <span>Dependency scanning with CVE, CVSS, and EPSS scoring</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
                      <span>AI-powered runtime testing in isolated sandbox</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-0.5">•</span>
                      <span>OpenSSF Scorecard security health metrics</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !identifier.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 text-base font-bold text-white shadow-lg hover:from-indigo-500 hover:to-purple-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 transition-all cursor-pointer dark:from-indigo-500 dark:to-purple-500 dark:hover:from-indigo-400 dark:hover:to-purple-400"
            >
              {isSubmitting ? (
                <>
                  <ArrowPathIcon className="size-6 animate-spin" />
                  Requesting Scan...
                </>
              ) : (
                <>
                  <MagnifyingGlassCircleIcon className="size-6" />
                  Request Scan
                </>
              )}
            </button>
          </form>
          </div>
        </div>

        {/* Scan History */}
        <div className="relative isolate overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gray-900/5 dark:bg-gray-800 dark:ring-white/10">
          <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 px-8 py-6">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-indigo-600 shadow-lg dark:bg-indigo-500">
                <ClockIcon className="size-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Scan History</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                  Track the status of your security scan requests
                </p>
              </div>
            </div>
          </div>

          {/* Status Filter */}
          <div className="border-b border-gray-200 px-8 py-4 dark:border-gray-700">
            <div className="flex flex-wrap gap-2">
              {(['all', 'completed', 'in_progress', 'queued', 'failed'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    filterStatus === status
                      ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {status === 'all' ? 'All' : status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  <span className={`ml-1.5 ${filterStatus === status ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>
                    ({statusCounts[status]})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Scan List */}
          <div className="p-4 space-y-3">
            {filteredScans.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-700">
                  <MagnifyingGlassCircleIcon className="size-10 text-gray-400" />
                </div>
                <h3 className="mt-4 text-base font-bold text-gray-900 dark:text-white">No scans found</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {filterStatus === 'all' 
                    ? 'Request a scan to get started'
                    : `No scans with status "${filterStatus.replace('_', ' ')}"`
                  }
                </p>
              </div>
            ) : (
              filteredScans.map((scan) => (
                <div
                  key={scan.id}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-indigo-200 dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-indigo-800"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      {/* Header */}
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-base font-bold text-gray-900 dark:text-white truncate">
                          {scan.serverName || scan.identifier}
                        </h3>
                        {getStatusBadge(scan.status)}
                        {scan.results && getRiskBadge(scan.results.riskLevel)}
                      </div>

                      {/* Identifier */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-flex items-center rounded-full bg-gradient-to-br from-gray-50 to-gray-100 px-3 py-1 text-xs font-bold text-gray-700 ring-1 ring-inset ring-gray-900/10 dark:from-gray-800 dark:to-gray-700 dark:text-gray-300 dark:ring-white/10">
                          {scan.targetType === 'github' && '🔗 GitHub'}
                          {scan.targetType === 'package' && '📦 Package'}
                          {scan.targetType === 'commit' && '🔍 Commit'}
                        </span>
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400 truncate">
                          {scan.identifier}
                        </span>
                      </div>

                      {/* Results or Status Info */}
                      {scan.status === 'completed' && scan.results && (
                        <div className="flex items-center gap-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                          <span>{scan.results.totalVulnerabilities} vulnerabilities</span>
                          {scan.results.criticalCount > 0 && (
                            <span className="font-bold text-red-600 dark:text-red-400">
                              {scan.results.criticalCount} critical
                            </span>
                          )}
                          {scan.results.highCount > 0 && (
                            <span className="font-bold text-orange-600 dark:text-orange-400">
                              {scan.results.highCount} high
                            </span>
                          )}
                        </div>
                      )}

                      {scan.status === 'failed' && scan.error && (
                        <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 dark:bg-red-900/20 dark:text-red-400">
                          <ExclamationTriangleIcon className="size-5" />
                          {scan.error}
                        </div>
                      )}

                      {(scan.status === 'queued' || scan.status === 'in_progress') && scan.estimatedCompletion && (
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          Est. completion: <span className="font-medium">{formatDate(scan.estimatedCompletion)}</span>
                        </div>
                      )}

                      {/* Timestamp */}
                      <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                        {scan.status === 'completed' && scan.completedAt && (
                          <span>Completed {formatDate(scan.completedAt)}</span>
                        )}
                        {scan.status !== 'completed' && (
                          <span>Requested {formatDate(scan.createdAt)}</span>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex shrink-0 items-center">
                      {scan.status === 'completed' && scan.serverId ? (
                        <Link
                          href={`/server/${scan.serverId}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-500 transition-colors cursor-pointer dark:bg-indigo-500 dark:hover:bg-indigo-400"
                        >
                          View Results
                          <ChevronRightIcon className="size-4" />
                        </Link>
                      ) : scan.status === 'failed' ? (
                        <button
                          onClick={() => {
                            setTargetType(scan.targetType)
                            setIdentifier(scan.identifier)
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                          className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                        >
                          Retry Scan
                          <ArrowPathIcon className="size-4" />
                        </button>
                      ) : (
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          {scan.status === 'in_progress' ? 'Scanning...' : 'Waiting...'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

