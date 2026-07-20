export function Header() {
  return (
    <header className="relative border-b border-border/30 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary rounded-2xl opacity-20 blur-lg"></div>
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">♥</span>
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-balance bg-gradient-to-r from-primary via-foreground to-accent bg-clip-text text-transparent">
              Relationship Insights
            </h1>
            <p className="text-sm text-muted-foreground mt-1">AI-Powered Relationship Analysis</p>
          </div>
        </div>
        <p className="text-lg text-foreground/80 max-w-3xl leading-relaxed text-balance">
          Discover deep insights about your relationship through scientific analysis. Our assessment evaluates key
          relationship dimensions to help you understand your connection better.
        </p>
      </div>
    </header>
  )
}
