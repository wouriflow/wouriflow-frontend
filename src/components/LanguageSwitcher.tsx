import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
] as const

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const active = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'

  return (
    <div
      className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 shadow-xs"
      role="group"
      aria-label={t('common.language')}
    >
      {LANGUAGES.map(({ code, label }) => {
        const isSelected = active === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => void i18n.changeLanguage(code)}
            aria-pressed={isSelected}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
              isSelected
                ? 'bg-[#0b2545] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
