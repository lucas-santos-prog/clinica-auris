import { cases } from "@/shared/constants/home.constants";
import React from "react";

export default function HomeGalerySection() {
  return (
    <section id="resultados" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-accent">
              Antes & Depois
            </span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 text-balance">
              A beleza do <span className="italic">natural</span>.
            </h2>
            <p className="text-muted-foreground mt-4 max-w-md">
              Resultados reais que respeitam a individualidade de cada rosto.
              Sem exageros, sem padronizações.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {cases.map((c) => (
            <div key={c.label} className="group">
              <div className="overflow-hidden rounded-2xl ring-1 ring-border bg-card">
                <img
                  src={c.img}
                  alt={c.label}
                  width={800}
                  height={1024}
                  loading="lazy"
                  className="w-full aspect-4/5 object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="mt-4">
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </p>
                <p className="text-sm font-medium mt-1">{c.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
