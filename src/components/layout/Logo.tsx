/** The dealt "stack" mark (taste-skill system.css): three bars getting shorter, a reading that gets faster. Same shape as public/favicon.svg. */
export function LogoMark({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      <rect x="2" y="2.5" width="20" height="5.5" rx="2.75" fill="#b11226" />
      <rect x="2" y="9.25" width="14" height="5.5" rx="2.75" fill="#efefef" />
      <rect x="2" y="16" width="8" height="5.5" rx="2.75" fill="#efefef" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-xl font-medium tracking-tight text-ink">Zapreflex</span>
    </span>
  );
}
