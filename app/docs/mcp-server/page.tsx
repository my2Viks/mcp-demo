'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import PublicHeader from '@/components/PublicHeader'

export default function McpServerDocsPage() {
  const [activeSection, setActiveSection] = useState('overview')

  // Scroll spy for active section highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const navigationSections = [
    { id: 'overview', name: 'Overview' },
    { id: 'installation', name: 'Installation' },
    { id: 'configuration', name: 'Configuration' },
    { id: 'tools', name: 'Available Tools' },
    { id: 'examples', name: 'Usage Examples' },
    { id: 'troubleshooting', name: 'Troubleshooting' },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <PublicHeader currentPath="/docs/mcp-server" />

      {/* Hero Section with Gradient */}
      <div className="relative isolate bg-gradient-to-b from-purple-100/20 via-white to-white pt-14 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900">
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
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-purple-200 to-indigo-200 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem] dark:from-purple-900 dark:to-indigo-900 dark:opacity-20"
          />
        </div>

        {/* Page Heading */}
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 relative">
          <div className="mb-16">
            <div className="mb-4 flex items-start gap-4">
              <div className="flex size-16 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 shadow-lg">
                <svg className="size-8 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                </svg>
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                  InspecMCP MCP Server
                </h1>
                <p className="mt-4 text-lg/8 text-gray-600 dark:text-gray-400">
                  Give Claude, Cursor, or any MCP client direct access to security intelligence
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex gap-12">
          {/* Sidebar */}
          <aside className="hidden lg:block lg:w-56 lg:flex-shrink-0 lg:sticky lg:top-20 lg:self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
            <nav>
              <div className="mb-4">
                <Link
                  href="/docs"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                >
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                  </svg>
                  Back to Docs
                </Link>
              </div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                Quick Links
              </h3>
              <ul role="list" className="space-y-1">
                {navigationSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`block px-3 py-2 text-sm/6 transition-colors border-l-2 ${
                        activeSection === section.id
                          ? 'text-purple-600 dark:text-purple-400 font-semibold border-purple-600 dark:border-purple-400'
                          : 'text-gray-700 dark:text-gray-400 font-medium border-transparent hover:text-gray-900 dark:hover:text-white hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      {section.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Documentation Content */}
          <div className="flex-1 min-w-0 space-y-16">
            {/* Overview */}
            <section id="overview" className="scroll-mt-24">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Overview</h2>
              <p className="mb-4 text-gray-600 dark:text-gray-400">
                The InspecMCP MCP Server is a Model Context Protocol server that gives your AI assistant (Claude Desktop, Cursor, or any MCP-compatible client) direct access to InspecMCP&apos;s security intelligence platform.
              </p>
              <p className="mb-6 text-gray-600 dark:text-gray-400">
                Instead of manually browsing the registry or calling APIs, you can ask your AI assistant natural language questions like:
              </p>
              <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-950">
                <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 dark:text-purple-400">→</span>
                    <span>&quot;Find me a secure MCP server for Slack integration&quot;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 dark:text-purple-400">→</span>
                    <span>&quot;Check if github.com/user/mcp-server has any vulnerabilities&quot;</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 dark:text-purple-400">→</span>
                    <span>&quot;Request a security scan for this MCP server package&quot;</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Installation */}
            <section id="installation" className="scroll-mt-24">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Installation</h2>
              <p className="mb-4 text-gray-600 dark:text-gray-400">
                Install the InspecMCP MCP Server globally using npm:
              </p>
              <div className="rounded-lg bg-gray-900 p-4 dark:bg-gray-950">
                <code className="text-sm text-gray-100">npm install -g @inspecmcp/mcp-server</code>
              </div>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                Or use npx to run it without installation:
              </p>
              <div className="mt-2 rounded-lg bg-gray-900 p-4 dark:bg-gray-950">
                <code className="text-sm text-gray-100">npx @inspecmcp/mcp-server</code>
              </div>
            </section>

            {/* Configuration */}
            <section id="configuration" className="scroll-mt-24">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Configuration</h2>
              
              {/* Claude Desktop */}
              <div className="mb-8">
                <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">Claude Desktop</h3>
                <p className="mb-4 text-gray-600 dark:text-gray-400">
                  Add the InspecMCP MCP Server to your Claude Desktop configuration file:
                </p>
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  macOS: <code className="rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800">~/Library/Application Support/Claude/claude_desktop_config.json</code>
                </p>
                <p className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Windows: <code className="rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800">%APPDATA%\Claude\claude_desktop_config.json</code>
                </p>
                <div className="overflow-x-auto rounded-lg bg-gray-900 p-4 dark:bg-gray-950">
                  <pre className="text-sm text-gray-100"><code>{`{
  "mcpServers": {
    "inspecmcp": {
      "command": "npx",
      "args": ["@inspecmcp/mcp-server"],
      "env": {
        "INSPECMCP_API_KEY": "your_api_key_here"
      }
    }
  }
}`}</code></pre>
                </div>
              </div>

              {/* Cursor */}
              <div>
                <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">Cursor</h3>
                <p className="mb-4 text-gray-600 dark:text-gray-400">
                  Add the InspecMCP MCP Server to your Cursor settings:
                </p>
                <ol className="mb-4 list-decimal space-y-2 pl-5 text-gray-600 dark:text-gray-400">
                  <li>Open Cursor Settings (Cmd/Ctrl + ,)</li>
                  <li>Navigate to &quot;MCP Servers&quot;</li>
                  <li>Click &quot;Add Server&quot; and paste the configuration:</li>
                </ol>
                <div className="overflow-x-auto rounded-lg bg-gray-900 p-4 dark:bg-gray-950">
                  <pre className="text-sm text-gray-100"><code>{`{
  "name": "inspecmcp",
  "command": "npx",
  "args": ["@inspecmcp/mcp-server"],
  "env": {
    "INSPECMCP_API_KEY": "your_api_key_here"
  }
}`}</code></pre>
                </div>
              </div>

              <div className="mt-6 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Note:</strong> You can get your API key from your InspecMCP dashboard (coming soon). For now, the MCP server works without authentication with rate limits.
                </p>
              </div>
            </section>

            {/* Available Tools */}
            <section id="tools" className="scroll-mt-24">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Available Tools</h2>
              <p className="mb-6 text-gray-600 dark:text-gray-400">
                The InspecMCP MCP Server exposes three tools that your AI assistant can use:
              </p>

              {/* Tool 1: recommend_servers */}
              <div className="mb-8 rounded-lg border border-gray-200 p-6 dark:border-gray-800">
                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                  <code className="text-purple-600 dark:text-purple-400">recommend_servers</code>
                </h3>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                  Get AI-powered MCP server recommendations based on use case and security requirements.
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Input:</p>
                    <div className="overflow-x-auto rounded bg-gray-50 p-3 dark:bg-gray-950">
                      <pre className="text-xs text-gray-800 dark:text-gray-200"><code>{`{
  "use_case": "string",           // e.g., "Slack integration"
  "max_risk_level": "string",     // "low", "medium", "high" (optional)
  "limit": number                 // Max results (optional, default: 5)
}`}</code></pre>
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Output:</p>
                    <div className="overflow-x-auto rounded bg-gray-50 p-3 dark:bg-gray-950">
                      <pre className="text-xs text-gray-800 dark:text-gray-200"><code>{`{
  "servers": [
    {
      "name": "string",
      "github_url": "string",
      "description": "string",
      "risk_level": "low" | "medium" | "high",
      "is_official": boolean,
      "match_reason": "string"
    }
  ]
}`}</code></pre>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tool 2: request_scan */}
              <div className="mb-8 rounded-lg border border-gray-200 p-6 dark:border-gray-800">
                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                  <code className="text-purple-600 dark:text-purple-400">request_scan</code>
                </h3>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                  Trigger a security scan for an MCP server by Git URL, commit hash, or package ID.
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Input:</p>
                    <div className="overflow-x-auto rounded bg-gray-50 p-3 dark:bg-gray-950">
                      <pre className="text-xs text-gray-800 dark:text-gray-200"><code>{`{
  "identifier": "string",         // Git URL, commit hash, or package ID
  "identifier_type": "string"     // "git_url", "commit_hash", "package_id"
}`}</code></pre>
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Output:</p>
                    <div className="overflow-x-auto rounded bg-gray-50 p-3 dark:bg-gray-950">
                      <pre className="text-xs text-gray-800 dark:text-gray-200"><code>{`{
  "scan_id": "string",
  "status": "queued" | "in_progress" | "completed",
  "estimated_completion": "string",  // ISO 8601 timestamp
  "message": "string"
}`}</code></pre>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tool 3: get_vulnerabilities */}
              <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                  <code className="text-purple-600 dark:text-purple-400">get_vulnerabilities</code>
                </h3>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                  Get detailed vulnerability information for a specific MCP server by GitHub URL. Results include static analysis findings (dependencies, code, secrets) and runtime behavioral detections.
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Input:</p>
                    <div className="overflow-x-auto rounded bg-gray-50 p-3 dark:bg-gray-950">
                      <pre className="text-xs text-gray-800 dark:text-gray-200"><code>{`{
  "github_url": "string"          // e.g., "https://github.com/user/repo"
}`}</code></pre>
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Output:</p>
                    <div className="overflow-x-auto rounded bg-gray-50 p-3 dark:bg-gray-950">
                      <pre className="text-xs text-gray-800 dark:text-gray-200"><code>{`{
  "server_name": "string",
  "risk_level": "low" | "medium" | "high",
  "summary": {
    "total": number,
    "critical": number,
    "high": number,
    "medium": number,
    "low": number
  },
  "vulnerabilities": [
    {
      "id": "string",
      "type": "mcp_server" | "dependency" | "code" | "secret" | "prompt_injection" | "runtime",
      "severity": "critical" | "high" | "medium" | "low",
      "title": "string",
      "description": "string",
      "cvss_score": number,      // For dependency & mcp_server types
      "epss_score": number,      // For dependency & mcp_server types
      "runtime_context": {       // Only for type: "runtime"
        "detection_type": "sandbox_escape" | "network_abuse" | "filesystem_abuse" | "process_execution" | "credential_theft" | "prompt_injection" | "resource_abuse" | "privacy_violation" | "dependency_abuse",
        "tool_name": "string",   // MCP tool that exhibited suspicious behavior
        "signal": "string",      // Short summary of the security signal
        "outcome": "string",     // Analysis outcome
        // Additional type-specific evidence fields:
        // - sandbox: { syscalls, policy, detected }
        // - network: { destination, protocol, bytesTransferred, expectedDomains }
        // - filesystem: { operation, path, accessMode, permissions }
        // - process: { command, args, environment, patterns }
        // - credentials: { accessType, targets, patterns }
        // - injection: { attackType, input, output, patterns }
        // - resource: { abuseType, peakUsage, limits }
        // - privacy: { violationType, dataAccessed, piiTypes }
        // - dependency: { lifecycleHooks, packages, actions }
      }
    }
  ]
}`}</code></pre>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Usage Examples */}
            <section id="examples" className="scroll-mt-24">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Usage Examples</h2>
              <p className="mb-6 text-gray-600 dark:text-gray-400">
                Here are some example prompts you can use with your AI assistant:
              </p>

              <div className="space-y-6">
                {/* Example 1 */}
                <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
                  <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">Finding a Secure Server</h3>
                  <div className="rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20">
                    <p className="text-sm text-purple-900 dark:text-purple-100">
                      &quot;I need a secure MCP server for GitHub integration. Can you recommend one with low security risk?&quot;
                    </p>
                  </div>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                    Your AI assistant will use the <code className="rounded bg-gray-100 px-1 dark:bg-gray-800">recommend_servers</code> tool to find suitable options.
                  </p>
                </div>

                {/* Example 2 */}
                <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
                  <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">Checking Vulnerabilities</h3>
                  <div className="rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20">
                    <p className="text-sm text-purple-900 dark:text-purple-100">
                      &quot;Check if https://github.com/modelcontextprotocol/servers has any security vulnerabilities&quot;
                    </p>
                  </div>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                    Your AI assistant will use the <code className="rounded bg-gray-100 px-1 dark:bg-gray-800">get_vulnerabilities</code> tool and provide a detailed report.
                  </p>
                </div>

                {/* Example 3 */}
                <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
                  <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">Requesting a Scan</h3>
                  <div className="rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20">
                    <p className="text-sm text-purple-900 dark:text-purple-100">
                      &quot;Can you request a security scan for https://github.com/user/new-mcp-server?&quot;
                    </p>
                  </div>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                    Your AI assistant will use the <code className="rounded bg-gray-100 px-1 dark:bg-gray-800">request_scan</code> tool and let you know when results are ready.
                  </p>
                </div>
              </div>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting" className="scroll-mt-24">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Troubleshooting</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-white">
                    Server not appearing in Claude Desktop
                  </h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600 dark:text-gray-400">
                    <li>Verify the configuration file path is correct</li>
                    <li>Ensure the JSON syntax is valid (no trailing commas)</li>
                    <li>Restart Claude Desktop completely</li>
                    <li>Check Claude Desktop logs for errors</li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-white">
                    Rate limit errors
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Without an API key, the MCP server is rate-limited. Add your <code className="rounded bg-gray-100 px-1 dark:bg-gray-800">INSPECMCP_API_KEY</code> to the environment variables to increase limits.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-white">
                    Tool execution failures
                  </h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600 dark:text-gray-400">
                    <li>Ensure you have an active internet connection</li>
                    <li>Check that the GitHub URL format is correct</li>
                    <li>Verify the MCP server package is up to date: <code className="rounded bg-gray-100 px-1 dark:bg-gray-800">npm update -g @inspecmcp/mcp-server</code></li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 rounded-lg bg-gray-50 p-6 dark:bg-gray-950">
                <p className="mb-2 text-sm font-semibold text-gray-900 dark:text-white">Need more help?</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Contact us at <a href="mailto:support@inspecmcp.dev" className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">support@inspecmcp.dev</a> or join our community Discord.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

