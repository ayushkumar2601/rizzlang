import { Mail, Linkedin, Github } from "lucide-react"

export function Footer() {
  return (
    <footer className="px-6 py-12 border-t border-border/40 bg-background text-foreground">
      <div className="container mx-auto max-w-6xl text-center space-y-6">
        {/* Social / Contact Section */}
        <div className="flex justify-center gap-6">
          <a
            href="mailto:kumarayush.professional@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/ayush-kumar-9003b5321/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/ayushkumar2601/rizzlang"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>

        {/* Footer Text */}
        <div className="space-y-3">
          <p className="text-base font-semibold text-primary">RizzLang</p>
          <p className="text-sm text-muted-foreground">
            A Gen Z themed toy language that transpiles into JavaScript
          </p>
          <p className="text-sm text-muted-foreground">
            Made with ❤️ by <span className="text-primary font-medium">Ayush</span>
          </p>
          <p className="text-xs text-muted-foreground/70">
            © {new Date().getFullYear()} Rizzlers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
