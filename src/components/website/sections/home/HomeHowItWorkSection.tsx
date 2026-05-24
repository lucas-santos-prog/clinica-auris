import { benefits, steps } from "@/shared/constants/home.constants";

export default function HomeHowItWorkSection() {
  return (
    <section id="procedimento" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-12 text-balance">
              O caminho para o <span className="italic">novo eu</span>.
            </h2>
            <div className="space-y-10">
              {steps.map((s) => (
                <div key={s.n} className="flex gap-6">
                  <div className="font-mono text-primary/40 text-3xl shrink-0">
                    {s.n}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">{s.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {s.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <img
                src={"/images/clinic.jpeg"}
                alt="Sala de consulta acolhedora"
                width={1280}
                height={1024}
                loading="lazy"
                className="w-full aspect-5/3 object-cover rounded-2xl"
              />
            </div>
          </div>

          <div className="bg-primary text-primary-foreground p-10 md:p-12 rounded-[2rem] lg:sticky lg:top-24">
            <span className="text-xs font-mono uppercase tracking-widest text-primary-foreground/60">
              Benefícios
            </span>
            <h3 className="font-display text-3xl md:text-4xl mt-4 mb-8">
              Resultados que mudam a forma como você se vê.
            </h3>
            <ul className="space-y-5">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-4">
                  <div className="size-6 rounded-full bg-accent text-primary grid place-items-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </div>
                  <span className="text-primary-foreground/90 leading-relaxed">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-10 pt-8 border-t border-primary-foreground/10 grid grid-cols-3 gap-4">
              <div>
                <p className="font-display text-3xl">+1.200</p>
                <p className="text-xs text-primary-foreground/60 mt-1">
                  Procedimentos
                </p>
              </div>
              <div>
                <p className="font-display text-3xl">15</p>
                <p className="text-xs text-primary-foreground/60 mt-1">
                  Anos de experiência
                </p>
              </div>
              <div>
                <p className="font-display text-3xl">98%</p>
                <p className="text-xs text-primary-foreground/60 mt-1">
                  Satisfação
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
