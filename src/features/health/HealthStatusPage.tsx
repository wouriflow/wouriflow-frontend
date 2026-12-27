import { useQuery } from '@tanstack/react-query'
import {
  Activity,
  Anchor,
  CheckCircle2,
  RefreshCw,
  ServerCrash,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '../../components/LanguageSwitcher'
import { fetchBackendHealth } from './api'

export function HealthStatusPage() {
  const { t } = useTranslation()

  const { data, isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: ['backend-health'],
    queryFn: fetchBackendHealth,
  })

  const isUp = data?.status === 'UP'

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0b2545] text-teal-300">
              <Anchor className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-[#0b2545]">
                WouriFlow
              </p>
              <p className="text-xs text-slate-500">{t('app.tagline')}</p>
            </div>
          </div>

          <LanguageSwitcher />
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-700">
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                {t('health.badge')}
              </span>
              <h1 className="mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {t('health.title')}
              </h1>
              <p className="mt-1.5 max-w-xl text-sm text-slate-600">
                {t('health.description')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              {t('health.retry')}
            </button>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  {t('health.endpointLabel')}
                </p>
                <code className="mt-1 block text-sm font-semibold text-slate-800">
                  GET /actuator/health
                </code>
              </div>

              {isLoading ? (
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
                  {t('health.status.loading')}
                </span>
              ) : isError ? (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                  <ServerCrash className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('health.status.unreachable')}
                </span>
              ) : isUp ? (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {data.status}
                </span>
              ) : (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                  {data?.status ?? 'UNKNOWN'}
                </span>
              )}
            </div>

            {isError && (
              <p className="mt-3 text-xs text-rose-700">
                {t('health.errorHint')}{' '}
                <span className="font-mono">({error.message})</span>
              </p>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0b2545]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {t('health.cards.stackTitle')}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {t('health.cards.stackDesc')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
              <Smartphone
                className="mt-0.5 h-5 w-5 shrink-0 text-teal-600"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {t('health.cards.pwaTitle')}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {t('health.cards.pwaDesc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
