import React from "react";
import ContactForm from "../../forms/ContactForm";

export default function HomeContactSection() {
  return (
    <section id="contato" className="py-24 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-accent">
            Comece hoje
          </span>
          <h2 className="font-display text-4xl md:text-6xl mt-3 mb-6 text-balance">
            Sua próxima foto pode ser sem <span className="italic">filtro</span>
            .
          </h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-10 max-w-md">
            Preencha o formulário e nossa equipe entra em contato em até 24h
            para agendar sua avaliação inicial.
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <span className="size-2 rounded-full bg-accent" />
              <span className="text-primary-foreground/80">
                Atendimento humanizado e sem pressa
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="size-2 rounded-full bg-accent" />
              <span className="text-primary-foreground/80">
                Orçamento transparente na primeira consulta
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="size-2 rounded-full bg-accent" />
              <span className="text-primary-foreground/80">
                Equipe preparada para crianças e adultos
              </span>
            </div>
          </div>
        </div>
        <ContactForm />

        {/* <form
          onSubmit={onSubmit}
          className="bg-background text-foreground p-8 md:p-10 rounded-3xl shadow-2xl shadow-primary/20"
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Nome completo
              </Label>
              <Input id="name" name="name" required placeholder="Seu nome" />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  WhatsApp
                </Label>
                <Input id="phone" name="phone" type="tel" required placeholder="(00) 00000-0000" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Para quem?
                </Label>
                <Select name="patient" defaultValue="adulto">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="adulto">Para mim (adulto)</SelectItem>
                    <SelectItem value="filho">Para meu filho(a)</SelectItem>
                    <SelectItem value="outro">Outro familiar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Conte um pouco (opcional)
              </Label>
              <Textarea id="message" name="message" rows={3} placeholder="O que te trouxe até aqui?" />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "Enviando..." : "Quero ser avaliado(a)"}
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Seus dados são confidenciais e usados apenas para contato.
            </p>
          </div>
        </form> */}
      </div>
    </section>
  );
}
