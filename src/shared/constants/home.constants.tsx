import { Backpack, Camera, Heart, LucideProps, Users } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export const problems: {
  icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  title: string;
  body: string;
}[] = [
  {
    icon: Backpack,
    title: "Bullying escolar",
    body: "Apelidos e brincadeiras maldosas marcam a infância e o desenvolvimento social do seu filho.",
  },
  {
    icon: Users,
    title: "Insegurança social",
    body: "Aquele desconforto constante em festas, entrevistas e novos ambientes que ninguém vê — só você.",
  },
  {
    icon: Heart,
    title: "Baixa autoestima",
    body: "Evitar o espelho, escolher penteados específicos, esconder atrás do cabelo. Cansa.",
  },
  {
    icon: Camera,
    title: "Vergonha em fotos",
    body: "Sempre o mesmo ângulo, sempre o mesmo cuidado. A foto de perfil que nunca acontece.",
  },
];

export const steps: {
  n: string;
  title: string;
  body: string;
}[] = [
  {
    n: "01",
    title: "Consulta inicial",
    body: "Conversa franca sobre desejos e avaliação detalhada da anatomia, com tempo para tirar todas as dúvidas — dos pais e da criança.",
  },
  {
    n: "02",
    title: "Plano cirúrgico",
    body: "Definimos a técnica ideal para um resultado simétrico e natural, respeitando a anatomia única de cada paciente.",
  },
  {
    n: "03",
    title: "Procedimento seguro",
    body: "Cirurgia rápida (1–2h), em ambiente hospitalar credenciado, com anestesia local e sedação para conforto total.",
  },
  {
    n: "04",
    title: "Recuperação assistida",
    body: "Acompanhamento próximo nos primeiros dias, com retorno à rotina em cerca de 7 a 10 dias.",
  },
];

export const benefits: string[] = [
  "Cicatrizes imperceptíveis, posicionadas atrás da orelha",
  "Recuperação rápida e retorno à rotina em poucos dias",
  'Harmonia facial preservada, sem aspecto de "orelha operada"',
  "Ganho imediato de autoconfiança e bem-estar emocional",
];

export const ba1 = "/images/before-after-1.jpeg";
export const ba2 = "/images/before-after-2.jpeg";
export const ba3 = "/images/before-after-3.jpeg";

export const cases: {
  img: any;
  label: string;
  note: string;
}[] = [
  {
    img: ba1,
    label: "Caso 01 — Paciente infantil, 8 anos",
    note: "Correção bilateral",
  },
  {
    img: ba2,
    label: "Caso 02 — Paciente adulto, 32 anos",
    note: "Otoplastia clássica",
  },
  {
    img: ba3,
    label: "Caso 03 — Paciente adulta, 27 anos",
    note: "Correção de assimetria",
  },
];

const family = "/images/family.jpeg";
const child = "/images/happy-child.jpeg";

export const testimonials = [
  {
    quote:
      "Meu filho voltou da escola sorrindo, falando dos amigos novos. Há muito tempo eu não via aquele brilho.",
    name: "Patrícia Rezende",
    role: "Mãe do Theo, 9 anos",
    image: family,
  },
  {
    quote:
      "Tinha 26 anos e nunca tinha tirado uma foto de perfil sem editar. Hoje é a foto do meu LinkedIn.",
    name: "Lucas Andrade",
    role: "Paciente adulto",
    image: null,
  },
  {
    quote:
      "O Theo me pediu pra cortar o cabelo curtinho. Pela primeira vez. Isso diz tudo.",
    name: "Theo, 9 anos",
    role: "Paciente infantil",
    image: child,
  },
];

export const faqs: {
  q: string;
  a: string;
}[] = [
  {
    q: "Com qual idade a cirurgia pode ser realizada?",
    a: "A partir dos 6 ou 7 anos de idade, quando as orelhas já completaram quase todo o seu crescimento e a criança começa a fase escolar. Em adultos, não há idade limite.",
  },
  {
    q: "A cirurgia deixa cicatrizes aparentes?",
    a: "Não. A incisão é feita na dobra natural atrás da orelha, tornando a cicatriz praticamente imperceptível mesmo com cabelo curto.",
  },
  {
    q: "Quanto tempo dura o procedimento?",
    a: "Entre 1h e 2h, dependendo da complexidade do caso. É feito com anestesia local e sedação, em ambiente hospitalar.",
  },
  {
    q: "Como é o pós-operatório?",
    a: "Uso de faixa protetora por aproximadamente 7 dias (24h) e mais 3 semanas apenas para dormir. Retorno ao trabalho ou escola em 7 a 10 dias.",
  },
  {
    q: "A cirurgia dói?",
    a: "O procedimento é indolor por causa da anestesia. No pós-operatório há um leve desconforto controlado com analgésicos comuns nos primeiros dias.",
  },
  {
    q: "O plano de saúde cobre a otoplastia?",
    a: "Em muitos casos pediátricos com indicação clínica, sim. Avaliamos cada situação individualmente e auxiliamos com a documentação necessária.",
  },
  {
    q: "Quais são os riscos?",
    a: "Como toda cirurgia, existem riscos mínimos (infecção, hematoma). Nossa equipe segue protocolos rigorosos e o acompanhamento pós-operatório reduz drasticamente qualquer intercorrência.",
  },
  {
    q: "Existe parcelamento?",
    a: "Sim. Trabalhamos com diversas formas de pagamento e parcelamento facilitado, discutidos na consulta de avaliação.",
  },
];
