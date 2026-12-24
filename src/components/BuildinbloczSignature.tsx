interface LogoProps {
  className?: string
  showText?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
}

export function BuildinbloczLogo({ className = '', showText = true, size = 'sm' }: LogoProps) {
  const sizes = {
    xs: { icon: 'w-4 h-4', text: 'text-[11px]' },
    sm: { icon: 'w-6 h-6', text: 'text-sm sm:text-base' },
    md: { icon: 'w-8 h-8', text: 'text-xl' },
    lg: { icon: 'w-10 h-10', text: 'text-2xl' },
  }
  const s = sizes[size]

  return (
    <div className={`inline-flex items-center gap-1.5 shrink-0 ${className}`}>
      <svg
        viewBox="0 0 56 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${s.icon} shrink-0`}
        aria-hidden="true"
      >
        <path d="M0 38 L10 16 L13 20 L16 13 L19 17 L22 11 L26 19 L23 22 L28 38 Z" fill="#6BA3A0" />
        <path d="M17 38 L27 14 L30 19 L33 11 L36 6 L39 10 L42 4 L45 9 L48 16 L45 14 L50 25 L53 38 Z" fill="#0e6f6a" />
        <path d="M33 11 L36 6 L39 10 L42 4 L45 9 L43 11 L40 8 L38 11 L36 8 L34 13 Z" fill="#3d9c97" />
        <path d="M16 13 L19 17 L22 11 L20 14 L18 16 L16 14 Z" fill="#3d9c97" />
      </svg>
      {showText && (
        <span className={`font-bold ${s.text} tracking-tight leading-none whitespace-nowrap`}>
          <span className="text-gray-800">BUILDIN</span>
          <span style={{ color: '#0e6f6a' }}>BLOCZ</span>
        </span>
      )}
    </div>
  )
}

export default function BuildinbloczSignature({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="https://buildinblocz.com"
      target="_blank"
      rel="noreferrer noopener"
      className={`inline-flex items-center justify-center gap-1.5 max-w-full bg-white rounded-xl shadow-sm border border-sky-100 text-slate-500 hover:text-slate-700 hover:shadow-md transition-all whitespace-nowrap ${
        compact ? 'px-2.5 py-1.5 text-[10px]' : 'px-3.5 py-2 text-xs'
      }`}
    >
      <span className="shrink-0">Powered by</span>
      <BuildinbloczLogo size={compact ? 'xs' : 'sm'} showText={true} />
    </a>
  )
}
