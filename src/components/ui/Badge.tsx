// Reusable badge — small colored label for mapping types and status

interface BadgeProps {
  className?: string
  children: React.ReactNode
}

export const Badge = ({ className = '', children }: BadgeProps) => (
  <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${className}`}>
    {children}
  </span>
)
