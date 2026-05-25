import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

// Componente que lanza un error al pulsarlo — el alumno debe envolverlo
function ComponenteProblematico() {
  const [trigger, setTrigger] = useState(false)
  if (trigger) throw new Error('Error del componente problemático')
  return (
    <Button variant="outline" size="sm" onClick={() => setTrigger(true)}>
      Disparar error
    </Button>
  )
}

/*
  ↓↓↓  TU RETO  ↓↓↓

  Crea aquí tu clase MiErrorBoundary que:
  1. Extienda Component
  2. Muestre un mensaje personalizado con el texto del error
  3. Tenga un botón "Reintentar" en el fallback que llame:
       this.setState({ hasError: false, error: null })
  4. Envuelva SOLO <ComponenteProblematico /> en el return de abajo,
     no el resto del contenido
*/

export default function Challenge() {
  return (
    <Card className="border-dashed">
      <CardContent className="pt-6">
        <p className="text-sm font-semibold text-foreground mb-3">Enunciado</p>
        <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside leading-relaxed mb-6">
          <li>
            Crea una clase <code className="text-foreground">MiErrorBoundary</code> que extienda{' '}
            <code className="text-foreground">Component</code>
          </li>
          <li>Muestra un mensaje personalizado con el texto del error</li>
          <li>
            Añade un botón <strong className="text-foreground">"Reintentar"</strong> en el fallback
            que resetee el estado para que el hijo pueda volver a renderizarse
          </li>
          <li>
            Envuelve <strong className="text-foreground">solo</strong>{' '}
            <code className="text-foreground">&lt;ComponenteProblematico /&gt;</code>,
            no el resto del contenido
          </li>
        </ol>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">Contenido exterior — no debe verse afectado</p>

          {/* ↓ Envuelve ComponenteProblematico con tu MiErrorBoundary */}
          <ComponenteProblematico />

          <p className="text-sm text-muted-foreground">Más contenido exterior — tampoco debe verse afectado</p>
        </div>
      </CardContent>
    </Card>
  )
}
