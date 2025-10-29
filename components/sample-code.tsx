export function SampleCode() {
  const sampleCode = `vibe x = 10
vibe y = 5
vibe z = x + y
yap("Sum is: " + z)

bet (z > 10) {
  yap("That's fire 🔥")
} nah {
  yap("mid 💀")
}

loopin (z < 20) {
  yap("loopin... " + z)
  z = z + 2
}`

  const expectedOutput = `Sum is: 15
That's fire 🔥
loopin... 15
loopin... 17
loopin... 19`

  return (
    <section className="px-4 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-5xl font-bold mb-4 text-secondary"
          >
            Documentation
          </h2>
          <p className="text-muted-foreground text-lg">See RizzLang in action with this sample code</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-primary flex items-center gap-2">
              <span>RizzLang Code</span>
              <span className="text-sm text-muted-foreground font-normal">(.rizz)</span>
            </h3>
            <div className="comic-bubble border-primary hand-drawn-shadow overflow-hidden">
              <div className="bg-card p-6">
                <pre className="text-foreground font-mono text-sm overflow-x-auto">{sampleCode}</pre>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-secondary flex items-center gap-2">
              <span>Expected Output</span>
              <span className="text-sm text-muted-foreground font-normal">(console)</span>
            </h3>
            <div className="comic-bubble border-secondary hand-drawn-shadow overflow-hidden">
              <div className="bg-card p-6">
                <pre className="text-foreground font-mono text-sm overflow-x-auto">{expectedOutput}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
