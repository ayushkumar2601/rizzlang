"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const DEFAULT_CODE = `vibe x = 10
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

// that protects strings, template literals, and comments from keyword replacement
function transpile(code: string): string {
  const keywords = [
    { from: /\bvibe\b/g, to: "let" },
    { from: /\bbet\b/g, to: "if" },
    { from: /\bnah\b/g, to: "else" },
    { from: /\bscroll\b/g, to: "for" },
    { from: /\bloopin\b/g, to: "while" },
    { from: /\byap\b/g, to: "console.log" },
  ]

  // Step 1: Extract and protect strings, template literals, and comments
  const protectedRegions: { start: number; end: number; content: string }[] = []
  let i = 0

  while (i < code.length) {
    const char = code[i]
    const nextChar = code[i + 1]

    // Single-line comment
    if (char === "/" && nextChar === "/") {
      const start = i
      i += 2
      while (i < code.length && code[i] !== "\n") {
        i++
      }
      protectedRegions.push({ start, end: i, content: code.slice(start, i) })
      continue
    }

    // Multi-line comment
    if (char === "/" && nextChar === "*") {
      const start = i
      i += 2
      while (i < code.length - 1) {
        if (code[i] === "*" && code[i + 1] === "/") {
          i += 2
          break
        }
        i++
      }
      protectedRegions.push({ start, end: i, content: code.slice(start, i) })
      continue
    }

    // Double-quoted string
    if (char === '"') {
      const start = i
      i++
      while (i < code.length) {
        if (code[i] === "\\") {
          i += 2 // Skip escaped character
          continue
        }
        if (code[i] === '"') {
          i++
          break
        }
        i++
      }
      protectedRegions.push({ start, end: i, content: code.slice(start, i) })
      continue
    }

    // Single-quoted string
    if (char === "'") {
      const start = i
      i++
      while (i < code.length) {
        if (code[i] === "\\") {
          i += 2 // Skip escaped character
          continue
        }
        if (code[i] === "'") {
          i++
          break
        }
        i++
      }
      protectedRegions.push({ start, end: i, content: code.slice(start, i) })
      continue
    }

    // Template literal
    if (char === "`") {
      const start = i
      i++
      while (i < code.length) {
        if (code[i] === "\\") {
          i += 2 // Skip escaped character
          continue
        }
        if (code[i] === "`") {
          i++
          break
        }
        // Note: We protect the entire template literal including ${...} expressions
        // This is intentional - template strings should be preserved as-is
        i++
      }
      protectedRegions.push({ start, end: i, content: code.slice(start, i) })
      continue
    }

    i++
  }

  // Step 2: Replace protected regions with placeholders
  const placeholders: string[] = []
  let workingCode = code

  // Sort regions by start position (descending) to replace from end to start
  protectedRegions.sort((a, b) => b.start - a.start)

  for (const region of protectedRegions) {
    const placeholder = `__PROTECTED_${placeholders.length}__`
    placeholders.push(region.content)
    workingCode = workingCode.slice(0, region.start) + placeholder + workingCode.slice(region.end)
  }

  // Step 3: Perform keyword replacements on unprotected code
  for (const keyword of keywords) {
    workingCode = workingCode.replace(keyword.from, keyword.to)
  }

  // Step 4: Restore protected regions
  for (let j = placeholders.length - 1; j >= 0; j--) {
    workingCode = workingCode.replace(`__PROTECTED_${j}__`, placeholders[j])
  }

  return workingCode
}

function genzErrorHandler(error: Error): string {
  const msg = error.message
  if (msg.includes("Unexpected token")) return `SUS 😳: you dropped an extra token bruh → ${msg}`
  if (msg.includes("missing")) return `Nice Try Diddy 💅: you forgot something → ${msg}`
  if (msg.includes("Unexpected end")) return `💀 Bro you forgot to close something → ${msg}`
  if (msg.includes("Invalid left-hand side"))
    return `SUS 🧐: bruh you tried to assign to something unassignable → ${msg}`
  if (msg.includes("is not defined")) return `Nice Try Diddy 💀: you used a variable before vibing it → ${msg}`
  return `💀 Compiler had a mid moment: ${msg}`
}

export function CodePlayground() {
  const [code, setCode] = useState(DEFAULT_CODE)
  const [output, setOutput] = useState("")

  const runCode = () => {
    try {
      const jsCode = transpile(code)
      let capturedOutput = ""

      const originalLog = console.log
      console.log = (...args: unknown[]) => {
        capturedOutput += args.join(" ") + "\n"
      }

      eval(jsCode)

      console.log = originalLog

      setOutput(capturedOutput.trim())
    } catch (err) {
      setOutput(genzErrorHandler(err as Error))
    }
  }

  return (
    <section className="px-4 py-16 md:py-32 -mt-24">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-5xl font-bold mb-4 text-primary"
          >
            Try It Live
          </h2>
          <p className="text-muted-foreground text-lg">Write some RizzLang and spill the tea</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-primary">‎ ‎ ‎ ‎ ‎RIZZlang Editor</h3>
              <Button
                onClick={runCode}
                className="sticker-btn bg-primary text-primary-foreground hover:bg-primary/90 hand-drawn-shadow font-semibold px-6 py-2 rounded-full mr-5"
              >
                Run it 💨‎ 
              </Button>
            </div>
            <div className="comic-bubble border-primary hand-drawn-shadow overflow-hidden">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-[500px] bg-card text-foreground font-mono text-sm p-6 resize-none focus:outline-none relative z-10"
                spellCheck={false}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-secondary">‎ ‎ ‎ ‎ ‎Output Console</h3>
            <div className="comic-bubble border-secondary hand-drawn-shadow overflow-hidden">
              <div className="bg-card h-[500px] p-6 overflow-auto">
                <pre className="text-foreground font-mono text-sm whitespace-pre-wrap">
                  {output || "// Output will appear here... 👀"}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
