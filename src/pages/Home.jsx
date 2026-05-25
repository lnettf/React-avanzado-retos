import { Link } from 'react-router'

const challenges = [
  {
    number: '01',
    slug: 'error-boundary',
    title: 'Error Boundary',
    description: 'Captura errores en el árbol de componentes sin que crashee toda la app.',
    difficulty: 'Avanzado',
    path: '/retos/error-boundary',
  },
  {
    number: '02',
    slug: 'i18n',
    title: 'Internacionalización',
    description: 'Sistema de traducciones con React Context y un hook personalizado.',
    difficulty: 'Intermedio',
    path: '/retos/i18n',
  },
]

const difficultyColors = {
  Avanzado: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  Intermedio: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  Básico: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-24">

        <header className="mb-20">
          <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">
            React Avanzado
          </p>
          <h1 className="text-5xl font-bold tracking-tight text-foreground mb-5 leading-tight">
            Retos de<br />componentes
          </h1>
          <p className="text-base text-muted-foreground max-w-md leading-relaxed">
            Cada reto tiene un ejemplo ya resuelto que puedes estudiar
            y un ejercicio para que lo implementes desde cero.
          </p>
        </header>

        <div className="space-y-3">
          {challenges.map((c) => (
            <Link
              key={c.slug}
              to={c.path}
              className="group flex items-center justify-between gap-6 rounded-xl border border-border bg-card px-6 py-5 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-center gap-5">
                <span className="text-xs font-mono font-semibold text-muted-foreground w-6 shrink-0">
                  {c.number}
                </span>
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <span className="font-semibold text-foreground text-base">{c.title}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColors[c.difficulty]}`}>
                      {c.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{c.description}</p>
                </div>
              </div>
              <span className="text-muted-foreground/40 group-hover:text-muted-foreground transition-colors shrink-0 text-lg">
                →
              </span>
            </Link>
          ))}
        </div>

      </div>
    </main>
  )
}
