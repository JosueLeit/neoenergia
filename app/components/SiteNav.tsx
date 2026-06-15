import Link from "next/link"

const links = [
  ["Benefícios", "#beneficios"],
  ["Processo", "#processo"],
  ["Modelos", "#modelos"],
  ["Dúvidas", "#duvidas"],
]

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--paper)]/85 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center justify-between">
        <Link href="#top" className="flex items-baseline gap-2">
          <span className="display text-2xl text-forest">Neoenergia</span>
          <span className="eyebrow hidden text-forest-300 sm:inline">/ energia livre</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="eyebrow text-forest/70 transition-colors hover:text-forest"
            >
              {label}
            </a>
          ))}
        </div>

        <a href="#contato" className="btn btn-ink text-[0.7rem]">
          Falar agora
        </a>
      </nav>
    </header>
  )
}
