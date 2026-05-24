import { MapPin, Phone } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="py-16 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2 space-y-4">
          <span className="font-display text-2xl italic text-primary">
            Clínica Auris
          </span>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            Especialistas em otoplastia para crianças e adultos. Atendimento
            humanizado, resultados naturais.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Contato
          </p>
          <p className="text-sm flex items-center gap-2">
            <Phone className="size-4 text-primary" /> (11) 0000-0000
          </p>
          <p className="text-sm flex items-center gap-2">
            <FaInstagram className="size-4 text-primary" /> @clinicaauris
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Endereço
          </p>
          <p className="text-sm flex items-start gap-2">
            <MapPin className="size-4 text-primary shrink-0 mt-0.5" />
            Av. Paulista, 1000 — Cj. 101
            <br />
            São Paulo, SP
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-xs text-muted-foreground">
        <p>
          © 2026 Clínica Auris. Dra. Helena Martins — CRM/SP 123.456 | RQE 78910
        </p>
        <p>Diretor técnico responsável.</p>
      </div>
    </footer>
  );
}
