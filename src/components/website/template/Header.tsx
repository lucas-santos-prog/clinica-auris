import React from "react";

export default function Header() {
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-display text-2xl tracking-tight text-primary italic"
        >
          Clínica Auris
        </a>
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-wider text-muted-foreground">
          <a
            href="#procedimento"
            className="hover:text-accent transition-colors"
          >
            Procedimento
          </a>
          <a href="#resultados" className="hover:text-accent transition-colors">
            Resultados
          </a>
          <a
            href="#depoimentos"
            className="hover:text-accent transition-colors"
          >
            Depoimentos
          </a>
          <a href="#faq" className="hover:text-accent transition-colors">
            Dúvidas
          </a>
        </div>
        <a
          href="#contato"
          className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Agendar
        </a>
      </div>
    </nav>
  );
}
