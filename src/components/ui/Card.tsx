// Reusable card container with optional border color

interface CardProps {
  className?: string
  children: React.ReactNode
}

export const Card = ({ className = '', children }: CardProps) => (
  <div className={`bg-white rounded-lg border shadow-sm p-4 ${className}`}>
    {children}
  </div>
)
