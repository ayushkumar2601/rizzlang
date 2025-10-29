export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-balance" style={{ fontFamily: "Comic Neue" }}>
            <span className="sparkle-text inline-block text-primary hand-drawn-shadow">RizzLang</span>
          </h1>
          <p className="text-xl md:text-3xl font-semibold text-foreground/90">Code Like a GenZ</p>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Where loops slay and vibes declare.
          </p>
        </div>
      </div>
    </section>
  )
}
