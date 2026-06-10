export type Mentor = {
  id: string
  name: string
  position: string
  bio: string
  topics: string[]
  photo_url: string | null
  linkedin_url?: string | null
  order: number
}

// Placeholder data — bude nahrazeno daty z Supabase.
// Bio a topics jsou dočasné, čekáme na potvrzení od mentorů.
export const MENTORS_PLACEHOLDER: Mentor[] = [
  {
    id: "1",
    name: "Milan Chvojka",
    position: "Design Leadership Lead, 2FRESH",
    bio: "Vede Design Leadership Team v 2FRESH. Začínal jako programátor, přešel do designu a projektového řízení. Dnes se věnuje design operations, nabírání designérů a R&D procesů.",
    topics: ["Design leadership", "Career growth", "Design operations", "Přechod do designu"],
    photo_url: null,
    order: 1,
  },
  {
    id: "2",
    name: "Lukáš Pitter",
    position: "Co-founder & Designer, 2FRESH",
    bio: "Spoluzakladatel 2FRESH s 25+ lety zkušeností. Pracoval pro Komerční banku, PepsiCo, HBO, O2 nebo MARS. Designoval AI rozhraní pro Silicon Valley startup.",
    topics: ["Product design", "AI interfaces", "Design metodologie", "Práce v agentuře"],
    photo_url: null,
    order: 2,
  },
  {
    id: "3",
    name: "Jan Murin",
    position: "UX Designer",
    bio: "Informace budou doplněny.",
    topics: ["UX design"],
    photo_url: null,
    order: 3,
  },
  {
    id: "4",
    name: "Adriána Rybárová",
    position: "Senior Product Designer",
    bio: "Ex-Microsoft (Tech for Social Impact, 300 000+ neziskovek). Dříve Wrike, Avast (3 VPN appky, 2,6M uživatelů). Zkušenosti se SaaS, bankovními systémy i IoT.",
    topics: ["Product design", "UX research", "SaaS", "Přechod na nový produkt"],
    photo_url: null,
    order: 4,
  },
  {
    id: "5",
    name: "Klára Scholleová",
    position: "Staff Product Designer, SentinelOne",
    bio: "Pracuje na enterprise kybernetickém softwaru v SentinelOne. Dříve Oracle, Česko.Digital (lead designérka volební a uprchlické platformy). 10+ let v designu.",
    topics: ["Enterprise UX", "Systems design", "AI workflows", "Neziskový sektor"],
    photo_url: null,
    order: 5,
  },
  {
    id: "6",
    name: "Jan Valder",
    position: "UX Community Lead, MONETA Money Bank",
    bio: "NNG certifikovaný designér s 25+ lety praxe. Od agentury přes principal a leadership role. Dnes UX Community Lead v MONETA a product navigator ve startupu Orbis.",
    topics: ["UX leadership", "Cross-functional spolupráce", "Kariérní přechod", "Práce v korporaci"],
    photo_url: null,
    order: 6,
  },
  {
    id: "7",
    name: "Jakub Kemr",
    position: "UX Lead, Česká spořitelna",
    bio: "10+ let v UX. Ve Spořce od 2015, dnes vede tým 20 UX designérů. Věnuje se uživatelskému testování, vizuálnímu designu a rozvoji týmu.",
    topics: ["UX leadership", "Uživatelské testování", "Práce v korporaci", "Budování týmu"],
    photo_url: null,
    order: 7,
  },
  {
    id: "8",
    name: "Adina Fox",
    position: "Head of Product Design, Košík.cz",
    bio: "Vede design tým v Košík.cz. Pomáhá zakladatelům a startupům s první verzí produktu, design systémy a týmy. 9 let zkušeností, mentoruje a přednáší na tech eventech.",
    topics: ["Product design", "Design systems", "Startupy", "Leadership"],
    photo_url: null,
    order: 8,
  },
  {
    id: "9",
    name: "Běla Beránková",
    position: "UX Designer",
    bio: "Informace budou doplněny.",
    topics: ["UX design"],
    photo_url: null,
    order: 9,
  },
  {
    id: "10",
    name: "Michal Strnadel",
    position: "Design Lead, Slevomat | Chairman, Asociace UX",
    bio: "Design leader, spoluzakladatel DSGHT.ai. Vede design ve Slevomatu a jako chairman Asociace UX ovlivňuje směr designu v Česku. Propojuje design, AI a strategii.",
    topics: ["Design leadership", "AI & design", "Strategie", "Kariéra v designu"],
    photo_url: null,
    order: 10,
  },
  {
    id: "11",
    name: "Radim Zacios",
    position: "UX Designer",
    bio: "Informace budou doplněny.",
    topics: ["UX design"],
    photo_url: null,
    order: 11,
  },
  {
    id: "12",
    name: "Petr Štědrý",
    position: "Lead UX Designer, 2FRESH",
    bio: "Jedna z předních osobností českého UX designu. Věnoval se skoro všemu, co s UX souvisí. V 2FRESH jako Lead UX Designer.",
    topics: ["UX design", "User research", "Práce v agentuře"],
    photo_url: null,
    order: 12,
  },
  {
    id: "13",
    name: "Jana Korbičková",
    position: "UX Designer",
    bio: "Informace budou doplněny.",
    topics: ["UX design"],
    photo_url: null,
    order: 13,
  },
  {
    id: "14",
    name: "Tomáš Padevět",
    position: "Product & Brand Designer",
    bio: "Designér a autor studie 'Cesta juniorních designérů v ČR' (Asociace UX). Dříve core designer v Komerční bance na mobilní appce s 1,5M denními uživateli.",
    topics: ["Product design", "Brand design", "Junior cesta", "Portfolio"],
    photo_url: null,
    order: 14,
  },
]
