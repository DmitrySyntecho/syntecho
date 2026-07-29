import { FadeIn } from '@/components/fade-in'

export interface CityHubTrustStat {
  value: string
  label?: string
  sub?: string
  valueClassName?: string
}

export function CityHubTrustStats({ stats }: { stats: CityHubTrustStat[] }) {
  return (
    <FadeIn delay={200} className="grid gap-4 sm:grid-cols-2">
      {stats.map((stat) => (
        <div
          key={`${stat.value}-${stat.label ?? ''}`}
          className="flex h-full flex-col rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm"
        >
          <div className={`gradient-text-bright font-bold leading-tight text-balance ${stat.valueClassName ?? 'text-2xl md:text-3xl'}`}>
            {stat.value}
          </div>
          {stat.label ? (
            <div className="mt-2 text-sm font-semibold text-foreground">{stat.label}</div>
          ) : null}
          {stat.sub ? (
            <div className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.sub}</div>
          ) : null}
        </div>
      ))}
    </FadeIn>
  )
}
