export default function BuildinbloczSignature({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="https://buildinblocz.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Powered by Buildinblocz"
      className={`inline-flex items-center gap-2 bg-white rounded-xl shadow-sm border border-gray-200/80 hover:shadow-md hover:border-[#5B9491]/40 transition-all ${
        compact ? 'px-3 py-1.5' : 'px-4 py-2.5'
      }`}
    >
      <span className="text-xs text-gray-600 font-medium">Powered by{' '}</span>
      <svg
        viewBox="0 0 54 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={compact ? 'w-5 h-5' : 'w-6 h-6 sm:w-7 sm:h-7'}
      >
        <path d="M0 38 L10 16 L13 20 L16 13 L19 17 L22 11 L26 19 L23 22 L28 38 Z" fill="#6BA3A0" />
        <path d="M17 38 L27 14 L30 19 L33 11 L36 6 L39 10 L42 4 L45 9 L48 16 L45 14 L50 25 L53 38 Z" fill="#5B9491" />
        <path d="M33 11 L36 6 L39 10 L42 4 L45 9 L43 11 L40 8 L38 11 L36 8 L34 13 Z" fill="#7FBCB8" />
        <path d="M16 13 L19 17 L22 11 L20 14 L18 16 L16 14 Z" fill="#7FBCB8" />
      </svg>
      <span className={`font-bold tracking-tight ${compact ? 'text-sm' : 'text-base sm:text-lg'}`}>
        <span className="text-gray-800">BUILDIN</span>
        <span className="text-[#3A6D6A]">BLOCZ</span>
      </span>
    </a>
  )
}
