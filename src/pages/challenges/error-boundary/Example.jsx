import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import ErrorBoundary from '@/components/ErrorBoundary'

function BuggyButton() {
  const [explode, setExplode] = useState(false)
  if (explode) throw new Error('¡El componente explotó!')
  return (
    <Button variant="destructive" size="sm" onClick={() => setExplode(true)}>
      Lanzar error
    </Button>
  )
}

export default function Example() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        El botón lanza un error. El <code className="text-foreground">ErrorBoundary</code> lo
        captura y muestra el fallback. El contenido exterior no se ve afectado.
      </p>

      <Card>
        <CardContent className="pt-6 space-y-4">
          <p className="text-sm text-foreground">Contenido exterior — nunca crashea</p>
          <ErrorBoundary>
            <BuggyButton />
          </ErrorBoundary>
          <p className="text-sm text-foreground">Más contenido exterior — tampoco crashea</p>
        </CardContent>
      </Card>

      <Card className="bg-muted/30">
        <CardHeader className="pb-2 pt-4 px-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Código del ejemplo
          </p>
        </CardHeader>
        <CardContent className="px-5 pb-5">
          <pre className="text-xs leading-relaxed text-foreground overflow-x-auto whitespace-pre-wrap">{`class ErrorBoundary extends Component {
  state = { hasError: false, error: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError)
      return <div>Algo salió mal: {this.state.error?.message}</div>
    return this.props.children
  }
}

// Uso:
<ErrorBoundary>
  <ComponenteQuePodriaFallar />
</ErrorBoundary>`}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}
