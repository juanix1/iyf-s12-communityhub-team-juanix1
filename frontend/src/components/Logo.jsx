export default function Logo({ className = '', size = 'md', showTagline = true }) {
  const sizeMap = {
    sm: { box: 'h-7 w-7', icon: 'h-4 w-4', title: 'text-sm' },
    md: { box: 'h-9 w-9', icon: 'h-6 w-6', title: 'text-base' },
    lg: { box: 'h-12 w-12', icon: 'h-8 w-8', title: 'text-xl' },
  };
  const s = sizeMap[size] ?? sizeMap.md;

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className={`flex ${s.box} items-center justify-center rounded-xl bg-njia-800 shadow-sm ring-1 ring-njia-700`}>
        <svg viewBox="0 0 36 36" className={`${s.icon}`} fill="none" aria-hidden="true">
          <path d="M7 27L14 9H19.5L12.5 27H7Z" fill="#34d399" />
          <path d="M16.5 27L23.5 9H29L22 27H16.5Z" fill="#fbbf24" />
          <circle cx="27.5" cy="8.5" r="2.5" fill="#ffffff" />
        </svg>
      </div>
      <div className="leading-tight">
        <span className={`block ${s.title} font-extrabold tracking-tight text-slate-900`}>
          Njia <span className="text-njia-700">CommunityHub</span>
        </span>
        {showTagline && (
          <span className="block text-[11px] font-medium text-slate-500">
            Commuter Route Intel
          </span>
        )}
      </div>
    </div>
  );
}
