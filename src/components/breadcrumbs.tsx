import Link from 'next/link'

type BreadcrumbItem = {
  label: string
  href?: string
  current?: boolean
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className="transition hover:text-emerald-700">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={item.current || isLast ? 'page' : undefined} className={isLast ? 'font-medium text-slate-900' : ''}>
                  {item.label}
                </span>
              )}

              {!isLast && <span aria-hidden="true" className="text-slate-400">/</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
