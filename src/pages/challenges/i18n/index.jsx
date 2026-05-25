import { Link } from 'react-router'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Example from './Example'
import Challenge from './Challenge'

export default function I18nPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-14">

        <Link to="/" className="text-sm text-muted-foreground hover:text-foreground mb-10 inline-flex items-center gap-1">
          ← Volver
        </Link>

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Internacionalización</h1>
            <span className="text-xs px-2.5 py-1 rounded-full font-semibold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
              Intermedio
            </span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Traducciones sin librerías externas usando React Context y un hook personalizado.
          </p>
        </header>

        <Tabs defaultValue="ejemplo">
          <TabsList className="mb-6 w-full">
            <TabsTrigger value="ejemplo" className="flex-1">Ejemplo resuelto</TabsTrigger>
            <TabsTrigger value="reto" className="flex-1">Tu reto</TabsTrigger>
          </TabsList>
          <TabsContent value="ejemplo">
            <Example />
          </TabsContent>
          <TabsContent value="reto">
            <Challenge />
          </TabsContent>
        </Tabs>

      </div>
    </main>
  )
}
