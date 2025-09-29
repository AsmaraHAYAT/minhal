import './globals.css'
import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Foodie Paradise',
  description: 'Discover delicious recipes and food stories from around the world'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="site-nav">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          © {new Date().getFullYear()} Foodie Paradise
        </footer>
      </body>
    </html>
  )
}
