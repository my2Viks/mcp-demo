import { ShieldCheckIcon, ExclamationTriangleIcon, XCircleIcon } from '@heroicons/react/20/solid'

interface RiskBadgeProps {
  risk: string | null
  size?: 'xs' | 'sm' | 'md'
}

export default function RiskBadge({ risk, size = 'xs' }: RiskBadgeProps) {
  const sizeConfig = {
    xs: {
      container: 'px-2.5 py-1 text-xs',
      icon: 'size-3.5'
    },
    sm: {
      container: 'px-3 py-1.5 text-sm', 
      icon: 'size-4'
    },
    md: {
      container: 'px-4 py-2 text-base',
      icon: 'size-5'
    }
  }

  const config = sizeConfig[size]

  switch (risk?.toLowerCase()) {
    case 'low':
      return (
        <span className={`inline-flex items-center gap-1 rounded-full bg-green-50 font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:ring-green-400/30 ${config.container}`}>
          <ShieldCheckIcon className={config.icon} />
          Low Risk
        </span>
      )
    case 'medium':
      return (
        <span className={`inline-flex items-center gap-1 rounded-full bg-yellow-50 font-medium text-yellow-700 ring-1 ring-inset ring-yellow-600/20 dark:bg-yellow-400/10 dark:text-yellow-400 dark:ring-yellow-400/30 ${config.container}`}>
          <ExclamationTriangleIcon className={config.icon} />
          Medium Risk
        </span>
      )
    case 'high':
      return (
        <span className={`inline-flex items-center gap-1 rounded-full bg-red-50 font-medium text-red-700 ring-1 ring-inset ring-red-600/20 dark:bg-red-400/10 dark:text-red-400 dark:ring-red-400/30 ${config.container}`}>
          <XCircleIcon className={config.icon} />
          High Risk
        </span>
      )
    default:
      return (
        <span className={`inline-flex items-center gap-1 rounded-full bg-gray-50 font-medium text-gray-700 ring-1 ring-inset ring-gray-600/20 dark:bg-gray-400/10 dark:text-gray-400 dark:ring-gray-400/30 ${config.container}`}>
          Unknown Risk
        </span>
      )
  }
}
