import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Descubra qual é a sua Tatuagem Ideal",
  description: "Quiz de perfil estético para descobrir o estilo de tatuagem ideal para você.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={inter.className}>
        <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">{children}</main>
      </body>
    </html>
  )
}
