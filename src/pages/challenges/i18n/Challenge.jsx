import { Card, CardContent } from '@/components/ui/card'

/*
  ↓↓↓  TU RETO  ↓↓↓

  Escribe aquí tu implementación:
  1. Un objeto de traducciones con al menos 3 idiomas (ej: es, en, fr)
  2. MiI18nContext + MiI18nProvider con createContext + useState
  3. Hook useMiTranslacion() que devuelva t(key)
  4. Un componente que use el hook y muestre al menos 3 textos traducidos
  5. Un <select> para cambiar entre los idiomas disponibles

  Luego monta tu MiI18nProvider y tu componente en el return de abajo.
*/

export default function Challenge() {
  return (
    <Card className="border-dashed">
      <CardContent className="pt-6">
        <p className="text-sm font-semibold text-foreground mb-3">Enunciado</p>
        <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside leading-relaxed mb-6">
          <li>
            Crea un objeto de traducciones con al menos{' '}
            <strong className="text-foreground">3 idiomas</strong> (ej: es, en, fr)
          </li>
          <li>
            Crea <code className="text-foreground">MiI18nContext</code> y{' '}
            <code className="text-foreground">MiI18nProvider</code> con{' '}
            <code className="text-foreground">createContext</code> +{' '}
            <code className="text-foreground">useState</code>
          </li>
          <li>
            Crea un hook <code className="text-foreground">useMiTranslacion()</code> que devuelva la función{' '}
            <code className="text-foreground">t(key)</code>
          </li>
          <li>Crea un componente que use el hook y muestre al menos 3 textos traducidos</li>
          <li>
            Añade un <code className="text-foreground">&lt;select&gt;</code> para cambiar entre los idiomas
          </li>
        </ol>

        {/* ↓ Monta aquí tu MiI18nProvider y tu componente */}
        <div className="rounded-lg border-2 border-dashed border-muted-foreground/20 p-8 text-center text-sm text-muted-foreground">
          Aquí va tu implementación
        </div>
      </CardContent>
    </Card>
  )
}
