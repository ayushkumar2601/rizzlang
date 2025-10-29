import { Hero } from "@/components/hero"
import { CodePlayground } from "@/components/code-playground"
import { SyntaxGuide } from "@/components/syntax-guide"
import { SampleCode } from "@/components/sample-code"
import { Footer } from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import { BackgroundBoxesDemo } from "@/components/BackgroundBoxesDemo"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ThemeToggle />
      <BackgroundBoxesDemo/>
      <CodePlayground />
      <SyntaxGuide />
      <SampleCode />
      <Footer />
    </main>
  )
}
