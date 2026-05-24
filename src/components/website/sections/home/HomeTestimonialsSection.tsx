import { testimonials } from "@/shared/constants/home.constants";

export default function HomeTestimonialsSection() {
  return (
    <section id="depoimentos" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-accent">
            Histórias reais
          </span>
          <h2 className="font-display text-4xl md:text-5xl mt-3 text-balance">
            Transformações que vão além da{" "}
            <span className="italic">aparência</span>.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-card border border-border rounded-3xl p-8 flex flex-col"
            >
              <blockquote className="font-display text-2xl leading-snug text-balance flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption className="flex items-center gap-4 mt-8 pt-6 border-t border-border">
                {t.image ? (
                  <img
                    src={t.image}
                    alt={t.name}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="size-14 rounded-full object-cover"
                  />
                ) : (
                  <div className="size-14 rounded-full bg-primary-soft grid place-items-center font-display text-primary text-xl">
                    {t.name[0]}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
