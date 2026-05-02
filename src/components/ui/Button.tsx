// Reusable button with variant support

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: React.ReactNode
}

export const Button = ({ variant = 'primary', className = '', children, ...props }: ButtonProps) => {
  const base = 'px-4 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1'
  const variants = {
    primary: 'bg-[#1E4D2B] text-white hover:bg-[#163d22] focus:ring-[#1E4D2B]',
    secondary: 'bg-[#C8B560] text-[#1a1a2e] hover:bg-[#b8a450] focus:ring-[#C8B560]',
    ghost: 'bg-transparent text-[#1E4D2B] border border-[#1E4D2B] hover:bg-green-50 focus:ring-[#1E4D2B]',
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
