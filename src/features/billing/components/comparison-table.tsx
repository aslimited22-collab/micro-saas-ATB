import { Card } from '@/components/ui/card'
import { getTranslations, type Locale } from '@/config/i18n'

interface ComparisonTableProps {
  locale?: Locale
}

export function ComparisonTable({ locale = 'pt-br' }: ComparisonTableProps) {
  const t = getTranslations(locale)

  const rows = [
    {
      feature: t.comparison.readingsPerDay,
      free: '1',
      monthly: t.comparison.unlimited,
      yearly: t.comparison.unlimited,
    },
    {
      feature: t.comparison.spreadTypes,
      free: '2',
      monthly: '3',
      yearly: '3',
    },
    {
      feature: t.comparison.history,
      free: `7 ${t.comparison.days}`,
      monthly: t.comparison.complete,
      yearly: t.comparison.complete,
    },
    {
      feature: t.comparison.interpretation,
      free: t.comparison.basic,
      monthly: t.comparison.advanced,
      yearly: t.comparison.advanced,
    },
    {
      feature: t.comparison.journal,
      free: t.comparison.basic,
      monthly: t.comparison.unlimited,
      yearly: t.comparison.unlimited,
    },
    {
      feature: t.comparison.export,
      free: null,
      monthly: true,
      yearly: true,
    },
    {
      feature: t.comparison.support,
      free: t.comparison.email,
      monthly: t.comparison.email,
      yearly: t.comparison.priority,
    },
  ]

  const planNames =
    locale === 'pt-br'
      ? ['Explorador', 'Místico', 'Místico Anual']
      : ['Explorer', 'Mystic', 'Mystic Yearly']

  return (
    <div>
      <h2 className="mb-8 text-center text-2xl font-bold text-white sm:text-3xl">
        {t.comparison.title}
      </h2>

      {/* Desktop Table */}
      <Card className="hidden overflow-hidden md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                {t.comparison.feature}
              </th>
              {planNames.map((name) => (
                <th key={name} className="px-6 py-4 text-center text-sm font-semibold text-white">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.feature} className="border-b border-white/5">
                <td className="px-6 py-4 text-sm text-white/80">{row.feature}</td>
                {[row.free, row.monthly, row.yearly].map((value, i) => (
                  <td key={i} className="px-6 py-4 text-center text-sm">
                    {value === null ? (
                      <svg
                        className="mx-auto h-4 w-4 text-white/20"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    ) : value === true ? (
                      <svg
                        className="mx-auto h-4 w-4 text-purple-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    ) : (
                      <span className="text-white/70">{value}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Mobile Cards */}
      <div className="space-y-4 md:hidden">
        {planNames.map((name, planIndex) => (
          <Card key={name} className="p-4">
            <h3 className="mb-3 text-lg font-bold text-white">{name}</h3>
            <ul className="space-y-2">
              {rows.map((row) => {
                const value = [row.free, row.monthly, row.yearly][planIndex]
                return (
                  <li key={row.feature} className="flex items-center justify-between text-sm">
                    <span className="text-white/60">{row.feature}</span>
                    {value === null ? (
                      <span className="text-white/20">—</span>
                    ) : value === true ? (
                      <svg
                        className="h-4 w-4 text-purple-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                    ) : (
                      <span className="text-white/80">{value}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}
