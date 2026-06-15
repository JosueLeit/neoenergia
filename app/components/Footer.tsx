import Link from "next/link"
import { contactConfig } from "../config/contact"

export function Footer() {
  return (
    <footer className="relative z-10 bg-ink text-paper">
      <div className="wrap py-20">
        {/* oversized wordmark */}
        <div className="mb-16 border-b border-[var(--line-dark)] pb-12">
          <p className="eyebrow mb-4 text-lime">Energia livre · limpa · certificada</p>
          <h2 className="display text-[15vw] leading-[0.82] text-paper md:text-[9rem]">
            Neoenergia
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="max-w-sm text-pretty text-moss">
              Geração, transmissão, distribuição e comercialização. Transformando energia em
              desenvolvimento sustentável para o Brasil.
            </p>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-moss">Navegação</h3>
            <ul className="space-y-3">
              {[
                ["Sobre a Neoenergia", "#top"],
                ["Mercado Livre", "#beneficios"],
                ["Soluções Empresariais", "#modelos"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-paper/80 transition-colors hover:text-lime">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-moss">Contato</h3>
            <ul className="space-y-3 text-sm text-paper/80">
              <li>
                <a href={`tel:${contactConfig.phone.replace(/\D/g, "")}`} className="transition-colors hover:text-lime">
                  {contactConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactConfig.email}`} className="transition-colors hover:text-lime">
                  {contactConfig.email}
                </a>
              </li>
              <li className="text-moss">{contactConfig.address}</li>
            </ul>
            <div className="mt-6 flex gap-4">
              <a
                href={contactConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-moss transition-colors hover:text-lime"
              >
                <span className="sr-only">LinkedIn</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-.88-.018-2.013-1.225-2.013-1.225 0-1.412 1.057-1.412 2.047v5.57h-3v-11h3v1.53h.044c.455-.86 1.562-1.764 3.21-1.764 3.437 0 4.208 2.262 4.208 5.207v6.027z" />
                </svg>
              </a>
              <a
                href={contactConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-moss transition-colors hover:text-lime"
              >
                <span className="sr-only">Instagram</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.012-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-[var(--line-dark)] pt-8 text-xs text-moss sm:flex-row sm:items-center sm:justify-between">
          <p className="mono">© {new Date().getFullYear()} NEOENERGIA · TODOS OS DIREITOS RESERVADOS</p>
          <p className="mono">CCEE · ANEEL · I-REC</p>
        </div>
      </div>
    </footer>
  )
}
