import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Fraunces, Archivo, JetBrains_Mono } from "next/font/google"

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
})

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Neoenergia · Mercado Livre de Energia",
  description:
    "Empresas com contas acima de R$ 5.000 podem reduzir até 35% da conta de luz com energia livre, limpa e certificada — conduzida pela Neoenergia.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${fraunces.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
