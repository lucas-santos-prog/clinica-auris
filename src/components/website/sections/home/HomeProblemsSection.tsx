import { problems } from "@/shared/constants/home.constants";

export default function HomeProblemsSection() {
  return (
    <section className="py-24 bg-primary-soft">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 max-w-2xl">
          <h2 className="font-display text-4xl md:text-5xl mb-6 text-balance">
            Mais que estética, uma jornada de{" "}
            <span className="italic">bem-estar</span>.
          </h2>
          <p className="text-muted-foreground text-pretty">
            Pequenos detalhes anatômicos podem gerar grandes impactos emocionais
            — em crianças que ainda estão se formando e em adultos que carregam
            isso há anos.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className="bg-card p-8 rounded-2xl shadow-sm border border-border animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="size-10 rounded-full bg-accent-soft grid place-items-center mb-6">
                <p.icon className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-3 text-card-foreground">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
