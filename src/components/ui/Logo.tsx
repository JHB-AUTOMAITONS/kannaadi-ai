import { Link } from 'react-router'
import { cn } from '@/lib/utils'

/** Official Kannaadi.ai brand logo (circular badge, includes the wordmark). Served from /public/logo.png. */
export function Logo({ className, to = '/' }: { className?: string; to?: string }) {
  return (
    <Link to={to} aria-label="Kannaadi.Ai — home" className={cn('inline-flex items-center', className)}>
      <img
        src="/logo.png"
        alt="Kannaadi.ai — AI virtual try-on"
        width={512}
        height={512}
        className="size-12 shrink-0 object-contain md:size-14"
      />
    </Link>
  )
}
