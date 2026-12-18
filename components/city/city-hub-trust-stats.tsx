export interface CityHubTrustStat {
  value: string
  label?: string
  sub?: string
  valueClassName?: string
}

/** Stats tiles under a hero picture (dark band). */
export function CityHubTrustStats({ stats }: { stats: CityHubTrustStat[] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-[16px] sm:grid-cols-2" style={{ background: 'var(--rd-line-dark)' }}>
      {stats.map((stat) => (
        <div key={`${stat.value}-${stat.label ?? ''}`} className="flex flex-col gap-1.5 p-5" style={{ background: 'var(--rd-ink-2)' }}>
          <span className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-white text-balance">{stat.value}</span>
          {stat.label ? (
            <span className="text-[14px] font-medium" style={{ color: 'var(--rd-on-dark-2)' }}>
              {stat.label}
            </span>
          ) : null}
          {stat.sub ? (
            <span className="text-[13px] leading-snug" style={{ color: 'var(--rd-on-dark-3)' }}>
              {stat.sub}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  )
}
