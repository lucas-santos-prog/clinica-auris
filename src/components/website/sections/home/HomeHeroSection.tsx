import { MessageCircle } from "lucide-react";

export default function HomeHeroSection() {
  return (
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div className="animate-fade-up">
        <span className="inline-block px-4 py-1 rounded-full bg-accent-soft text-accent-foreground text-xs font-semibold uppercase tracking-widest mb-6">
          Otoplastia para todas as idades
        </span>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-balance mb-8">
          A liberdade de sentir{" "}
          <span className="italic text-primary">o ar</span> tocando o rosto.
        </h1>
        <p className="text-lg text-muted-foreground max-w-[48ch] mb-10 text-pretty leading-relaxed">
          Para a criança que quer brincar sem se esconder e para o adulto que
          quer prender o cabelo sem pensar duas vezes. Otoplastia humanizada,
          com foco em resultados naturais.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <a
            href="https://wa.me/5500000000000"
            className="inline-flex items-center justify-center gap-2 bg-whatsapp text-white px-8 py-4 rounded-xl font-semibold shadow-xl shadow-primary/10 hover:scale-[1.02] transition-transform"
          >
            <MessageCircle className="size-5" />
            Falar no WhatsApp
          </a>
          <a
            href="#procedimento"
            className="inline-flex items-center justify-center border border-primary/20 px-8 py-4 rounded-xl font-semibold hover:bg-primary-soft transition-colors"
          >
            Conhecer o método
          </a>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-8">
          {[
            "Equipe especializada",
            "Pós-operatório humanizado",
            "Avaliação personalizada",
          ].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-accent" />
              <span className="text-xs font-mono uppercase tracking-tight text-muted-foreground">
                {t}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="animate-fade-up [animation-delay:200ms]">
        <div className="relative">
          <div className="absolute -inset-6 bg-primary-soft rounded-[2.5rem] blur-2xl opacity-60" />
          <img
            src={"/images/hero-image.jpeg"}
            alt="Mulher serena com cabelo preso, orelha visível"
            width={1024}
            height={1280}
            className="relative w-full aspect-4/5 object-cover rounded-[2rem] shadow-2xl shadow-primary/10"
          />
          <div className="absolute -bottom-6 -left-6 bg-card ring-1 ring-border p-4 rounded-2xl shadow-lg max-w-55 hidden md:block">
            <p className="text-xs text-foreground leading-relaxed italic">
              "A primeira vez que prendi o cabelo em público sem pensar nas
              minhas orelhas — eu chorei."
            </p>
            <p className="text-[10px] font-mono uppercase tracking-wider mt-2 text-primary">
              Marina, 28
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
