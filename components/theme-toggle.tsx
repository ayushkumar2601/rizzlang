"use client"

import { useTheme } from "./theme-provider"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  const isLight = theme === "light"

  return (
    <button
      onClick={toggleTheme}
      className={`fixed top-6 left-6 z-[99] p-4 rounded-full shadow-lg transition-all duration-300 
        ${
          isLight
            ? "bg-[#0c0c0c] text-white hover:bg-neutral-800" // 🌙 Light mode
            : "bg-white text-yellow-500 hover:bg-yellow-100" // ☀️ Dark mode
        }
        hover:scale-110
      `}
      aria-label="Toggle theme"
    >
      {isLight ? (
        // 🌙 Moon Icon (for light mode → switch to dark)
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        // ☀️ Sun Icon (for dark mode → switch to light)
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="none"
        >
          <circle cx="12" cy="12" r="5" />
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 1v3" /> {/* top ray */}
            <path d="M12 20v3" /> {/* bottom ray */}
            <path d="M2 12h3" /> {/* left ray */}
            <path d="M20 12h3" /> {/* right ray */}
            <path d="m4.22 4.22 2.12 2.12" /> {/* top-left ray */}
            <path d="m17.66 17.66 2.12 2.12" /> {/* bottom-right ray */}
            <path d="m4.22 19.78 2.12-2.12" /> {/* bottom-left ray */}
            <path d="m17.66 6.34 2.12-2.12" /> {/* top-right ray */}
          </g>
        </svg>
      )}
    </button>
  )
}
