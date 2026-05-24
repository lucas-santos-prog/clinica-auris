export default function HomeAboutSection() {
  return (
    <section className="py-24 bg-primary-soft">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_1.2fr] gap-16 items-center">
        <div className="relative">
          <img
            src={"/images/doctor.jpeg"}
            alt="Dra. Helena Martins"
            width={1024}
            height={1280}
            loading="lazy"
            className="w-full max-w-md aspect-4/5 object-cover rounded-[2rem] shadow-xl shadow-primary/10"
          />
          <div className="absolute -bottom-6 -right-6 bg-card ring-1 ring-border px-5 py-3 rounded-2xl shadow-lg">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              CRM/SP
            </p>
            <p className="font-semibold">123.456 — RQE 78910</p>
          </div>
        </div>
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-accent">
            A especialista
          </span>
          <h2 className="font-display text-4xl md:text-5xl mt-3 mb-6 text-balance">
            Dra. Helena <span className="italic">Martins</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Cirurgiã plástica formada pela USP com mais de 15 anos dedicados à
            cirurgia plástica facial e otoplastia. Membro titular da Sociedade
            Brasileira de Cirurgia Plástica e referência em correção de orelhas
            proeminentes para o público pediátrico.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            "Cada criança que sai da consulta sorrindo me lembra por que escolhi
            essa especialidade. Não opero orelhas — devolvo a infância que o
            espelho estava tirando."
          </p>
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            <div>
              <p className="font-display text-3xl text-primary">15+</p>
              <p className="text-xs text-muted-foreground mt-1">
                Anos de prática
              </p>
            </div>
            <div>
              <p className="font-display text-3xl text-primary">1.2k</p>
              <p className="text-xs text-muted-foreground mt-1">
                Pacientes atendidos
              </p>
            </div>
            <div>
              <p className="font-display text-3xl text-primary">USP</p>
              <p className="text-xs text-muted-foreground mt-1">Formação</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
