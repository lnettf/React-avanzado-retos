import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { I18nProvider, useTranslation } from './I18nContext'

function GreetingCard() {
  const { t, locale, toggleLocale } = useTranslation()
  return (
    <div className="space-y-3">
      <div className="text-sm space-y-1.5">
        <p><span className="text-muted-foreground w-20 inline-block">Saludo</span> {t('greeting')}</p>
        <p><span className="text-muted-foreground w-20 inline-block">Pregunta</span> {t('question')}</p>
        <p><span className="text-muted-foreground w-20 inline-block">Despedida</span> {t('farewell')}</p>
      </div>
      <div className="flex items-center gap-3 pt-1">
        <Button variant="outline" size="sm" onClick={toggleLocale}>
          {t('toggle')}
        </Button>
        <span className="text-xs text-muted-foreground">
          locale: <code className="text-foreground">{locale}</code>
        </span>
      </div>
    </div>
  )
}

export default function Example() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Un <code className="text-foreground">I18nProvider</code> gestiona el locale.
        El hook <code className="text-foreground">useTranslation()</code> expone{' '}
        <code className="text-foreground">t(key)</code> para traducir desde cualquier hijo.
      </p>

      <Card>
        <CardContent className="pt-6">
          <I18nProvider>
            <GreetingCard />
          </I18nProvider>
        </CardContent>
      </Card>

      <Card className="bg-muted/30">
        <CardHeader className="pb-2 pt-4 px-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Código del ejemplo
          </p>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <pre className="text-xs leading-relaxed text-foreground overflow-x-auto whitespace-pre-wrap">{`const I18nContext = createContext(null)

function I18nProvider({ children }) {
  const [locale, setLocale] = useState('es')
  const t = (key) => translations[locale][key] ?? key
  const toggle = () => setLocale(l => l === 'es' ? 'en' : 'es')
  return (
    <I18nContext.Provider value={{ locale, t, toggle }}>
      {children}
    </I18nContext.Provider>
  )
}

function useTranslation() {
  return useContext(I18nContext)
}

// Uso:
<I18nProvider>
  <MiComponente />   {/* puede llamar useTranslation() */}
</I18nProvider>`}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}
