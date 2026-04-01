import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
        itemScope
        itemType="https://schema.org/BreadcrumbList"
      >
        {items.map((item, index) => (
          <li key={index} itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            {item.href ? (
              <Link
                href={item.href}
                itemProp="item"
                className="hover:text-primary transition-colors"
              >
                <span itemProp="name">{item.label}</span>
              </Link>
            ) : (
              <span itemProp="name" className="text-foreground/80">
                {item.label}
              </span>
            )}
            <meta itemProp="position" content={String(index + 1)} />

            {index < items.length - 1 && (
              <ChevronRight className="h-3.5 w-3.5 mx-1.5 inline" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
