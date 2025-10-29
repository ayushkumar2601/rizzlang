export function SyntaxGuide() {
  const syntax = [
    {
      rizz: "vibe",
      desc: "Declare and assign variables",
      example: "vibe x = 10;",
    },
    {
      rizz: "bet",
      desc: "Execute code if condition is true",
      example: "bet (x > 5) { yap(x); }",
    },
    {
      rizz: "nah",
      desc: "Execute code when condition is false",
      example: "bet (x > 5) { } nah { yap(0); }",
    },
    {
      rizz: "loopin",
      desc: "Repeat code while condition is true",
      example: "loopin (x < 10) { x = x + 1; }",
    },
    {
      rizz: "scroll",
      desc: "Loop through a range of values",
      example: "scroll (vibe i = 0; i < 5; i = i + 1) { }",
    },
    {
      rizz: "yap",
      desc: "Print output to the console",
      example: 'yap("Hello World!");',
    },
  ]

  return (
    <section className="px-4 py-4 md:py-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-5xl font-bold mb-4 text-accent"
          >
            Syntax Guide
          </h2>
          <p className="text-muted-foreground text-lg">Learn the RizzLang keywords that make coding slap</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {syntax.map((item) => (
            <div
              key={item.rizz}
              className="comic-bubble border-primary p-6 hand-drawn-shadow sticker-btn hover:scale-105 transition-transform"
            >
              <div className="mb-3">
                <code className="text-2xl font-bold text-primary font-mono">{item.rizz}</code>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>
              <div className="p-3 rounded-xl bg-muted/50 border-2 border-dashed border-border">
                <code className="text-xs text-secondary font-mono break-all">{item.example}</code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
