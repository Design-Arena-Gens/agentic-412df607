import Link from "next/link";

type TimelineItem = {
  year: string;
  title: string;
  description: string;
  category: "vision" | "operations" | "portfolio" | "innovation" | "global";
};

const timeline: TimelineItem[] = [
  {
    year: "2024",
    title: "Program LIGHT//One Vision Blueprint",
    description:
      "Kompleksowa rama synergii operacyjnej zintegrowana z modułami AI i analityką predykcyjną do zarządzania łańcuchem dostaw i zasobami.",
    category: "vision"
  },
  {
    year: "2025",
    title: "Centralizacja Operacyjna HUB: Lumen Nexus",
    description:
      "Uruchomienie sieci centrów kontrolnych z cyfrowymi bliźniakami procesów, gwarantujących 30% wzrost efektywności logistycznej.",
    category: "operations"
  },
  {
    year: "2026",
    title: "Strategic Portfolio Stack",
    description:
      "Segmentacja inwestycji w pięć mikrofunduszy: Energetyka Adaptacyjna, Mobilność, Agritech, Smart Habitat i Deep Light Intelligence.",
    category: "portfolio"
  },
  {
    year: "2027",
    title: "Tech Innovation Lab",
    description:
      "Skalowanie platformy Growspec™ z sensorami hiperspektralnymi oraz e-mobility chassis wykorzystującymi LED Matrix Drive.",
    category: "innovation"
  },
  {
    year: "2028",
    title: "Global Reach Grid",
    description:
      "Wdrożenie struktur partnerskich na pięciu kontynentach z lokalnymi węzłami operacyjnymi i wspólną chmurą danych LightSphere.",
    category: "global"
  }
];

const sectionAnchors = [
  { id: "vision", label: "CEO & Vision" },
  { id: "hub", label: "Operational Hub" },
  { id: "portfolio", label: "Strategic Portfolio" },
  { id: "innovation", label: "Tech Innovation" },
  { id: "reach", label: "Global Reach" }
];

export default function Page() {
  return (
    <main className="relative grid-overlay min-h-screen">
      <div className="absolute inset-0 -z-10 opacity-60 bg-hero-gradient" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_10%_10%,rgba(94,245,255,0.25),transparent_45%),radial-gradient(circle_at_90%_20%,rgba(79,211,255,0.18),transparent_55%),radial-gradient(circle_at_50%_80%,rgba(139,255,155,0.18),transparent_50%)]" />

      <header className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-24 lg:flex-row lg:items-end">
          <div className="flex-1">
            <span className="text-sm uppercase tracking-[0.4em] text-white/60">
              Global Command • Light 1
            </span>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.05] text-white lg:text-6xl xl:text-7xl">
              TOMASZ WŁADYSŁAW BARCZYK
            </h1>
            <h2 className="mt-4 text-2xl font-light text-neon-blue tracking-widest lg:text-3xl">
              CEO ŚWIATŁA | ARCHITEKT STRATEGICZNEJ DYWERSYFIKACJI
            </h2>
            <p className="mt-8 max-w-3xl text-lg text-white/70 lg:text-xl">
              „Przewaga konkurencyjna to synergia operacyjna i technologia, która
              wyprzedza jutro.”
            </p>
            <div className="mt-12 flex flex-wrap gap-4 text-sm uppercase tracking-[0.3em] text-white/50">
              {sectionAnchors.map((item) => (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  className="transition-colors hover:text-neon-cyan"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 p-1 shadow-glow backdrop-blur lg:max-w-md">
            <div className="relative overflow-hidden rounded-3xl bg-black/80 px-8 py-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(79,211,255,0.32),transparent_65%)] blur-2xl" />
              <div className="relative flex flex-col gap-6">
                <span className="text-xs uppercase tracking-[0.45em] text-white/50">
                  Silhouette Protocol
                </span>
                <div className="rounded-3xl border border-white/10 bg-white/5 py-20 text-center text-sm tracking-[0.55em] text-white/70">
                  SYLWETKA LIDERA: STRATEGIC HUM
                </div>
                <p className="text-sm text-white/60">
                  Protokół komunikacyjny klasy C-suite zorientowany na presję
                  czasową, minimalizm informacji i maksymalną przejrzystość
                  decyzji.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="relative">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-24 lg:flex-row">
          <div className="w-full max-w-xs space-y-8 text-sm text-white/60">
            <p>
              Mapowanie osi czasu Light 1 koncentruje się na spójnych
              przepływach danych, kapitału i talentu — wszystko zsynchronizowane
              z globalnymi wskaźnikami zrównoważonej transformacji.
            </p>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xs uppercase tracking-[0.35em] text-white/50">
                Sygnały sterujące
              </h3>
              <ul className="mt-5 space-y-3 text-white/70">
                <li>• Strategia równoległych inwestycji w pionie i poziomie</li>
                <li>• Architektura danych bez tarcia</li>
                <li>• Projektowanie odporności pod kątem globalnych megatrendów</li>
              </ul>
            </div>
          </div>
          <div className="flex-1">
            <div className="relative">
              <div className="absolute left-4 h-full w-[3px] rounded-full bg-gradient-to-b from-neon-blue via-white/30 to-neon-green/80 md:left-1/2" />
              <div className="space-y-12 md:pl-12 md:pr-12">
                {timeline.map((item, index) => (
                  <article
                    key={item.year}
                    className="relative pl-16 md:pl-0 md:text-center"
                  >
                    <div className="absolute left-4 top-2 h-4 w-4 -translate-x-1/2 rounded-full border border-white/40 bg-night shadow-[0_0_12px_rgba(79,211,255,0.6)] md:left-1/2" />
                    <div className="md:inline-block md:max-w-lg md:text-left">
                      <span className="text-xs font-mono uppercase tracking-[0.45em] text-white/40">
                        {item.year}
                      </span>
                      <h3
                        className="mt-3 text-xl font-semibold text-white"
                        id={`timeline-${index}`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-3 text-base text-white/70">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="vision"
        className="section-blur relative border-y border-white/10 bg-white/5"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-neon-blue">
              CEO & Vision
            </span>
            <h3 className="mt-6 text-3xl font-semibold text-white">
              Architektura liderstwa opartego na danych, energii i wynikach
            </h3>
            <p className="mt-6 text-lg text-white/70">
              Tomasz Władysław Barczyk konstruuje strategie Light 1 jak
              precyzyjną matrycę świetlną: węzły decyzyjne są zasilane
              informacją w czasie rzeczywistym, a inwestycje są kalibrowane do
              wyśrubowanych benchmarków efektywności. Każdy projekt jest
              taktowany w zgodzie z globalnymi regulatorami, partnerstwami
              technologicznymi oraz wskaźnikami ESG.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-night/80 p-8">
            <h4 className="text-sm uppercase tracking-[0.35em] text-white/50">
              Wektor przewagi
            </h4>
            <ul className="mt-6 space-y-5 text-white/70">
              <li>• Priorytetyzacja współdziałających strumieni przychodu</li>
              <li>• Integracja struktur zarządczych z kolektywną inteligencją</li>
              <li>• Skalowalne modele CAPEX/OPEX dostosowane do boomu AI</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="hub" className="relative border-b border-white/10 bg-night/60">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 py-24 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <span className="text-xs uppercase tracking-[0.35em] text-neon-cyan">
              Operational Hub (Centralizacja)
            </span>
            <h3 className="mt-6 text-3xl font-semibold text-white">
              Lumen Nexus — sterowanie operacjami w czasie rzeczywistym
            </h3>
            <p className="mt-6 text-lg text-white/70">
              Centralny hub Light 1 umożliwia zarządzanie end-to-end:
              autonomiczne alerty AI, symulacje scenariuszy oraz hybrydowe
              centra kontrolne łączące inżynierię i finansowanie. Każdy region
              korzysta z tych samych standardów SLA oraz paneli telemetrii.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Digital Twins",
                description:
                  "Modelowanie procesów i infrastruktury z synchronizacją danych co 12 sekund."
              },
              {
                title: "Command Fabric",
                description:
                  "Warstwa decyzyjna wykorzystująca inteligencję kooperacyjną ludzi i algorytmów."
              },
              {
                title: "Resilience Index",
                description:
                  "Metryka odporności supply-chain łącząca 37 wskaźników ryzyka."
              },
              {
                title: "Talent Grid",
                description:
                  "Globalne mapowanie kompetencji i automatyzacja przydziałów projektowych."
              }
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <h4 className="font-mono text-sm uppercase tracking-[0.3em] text-neon-blue">
                  {card.title}
                </h4>
                <p className="mt-4 text-white/70">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="portfolio"
        className="section-blur relative border-b border-white/10 bg-[rgba(8,13,24,0.85)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <span className="text-xs uppercase tracking-[0.35em] text-neon-blue">
            Strategic Portfolio
          </span>
          <h3 className="mt-6 text-3xl font-semibold text-white">
            Portfolio modułowe: pięć mikrofunduszy Light 1
          </h3>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Energetyka Adaptacyjna",
                focus: "Inteligentne sieci, magazynowanie energii, fotonikę."
              },
              {
                name: "Mobilność",
                focus: "Platformy e-mobility, autonomiczne podzespoły i logistyka zero-emission."
              },
              {
                name: "Agritech",
                focus: "Systemy kontrolowanego wzrostu, agrorobotyka i bioinformatyka."
              },
              {
                name: "Smart Habitat",
                focus: "Infrastruktura przestrzeni hybrydowych, światło adaptacyjne, sensoryka."
              },
              {
                name: "Deep Light Intelligence",
                focus: "AI do optymalizacji energii i predykcji popytu."
              },
              {
                name: "Capital Synergy Desk",
                focus:
                  "Desk ds. M&A i joint venture, orkiestrujący synergię portfela."
              }
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 hover:border-neon-cyan/60 hover:shadow-glow transition"
              >
                <h4 className="text-lg font-semibold text-white">
                  {item.name}
                </h4>
                <p className="mt-3 text-sm text-white/70">{item.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="innovation"
        className="relative border-b border-white/10 bg-gradient-to-br from-[#051509] via-[#030712] to-[#030712]"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="flex flex-col gap-16 lg:flex-row">
            <div className="flex-1">
              <span className="text-xs uppercase tracking-[0.35em] text-neon-green">
                Tech Innovation
              </span>
              <h3 className="mt-6 text-3xl font-semibold text-white">
                Automotive & Agritech — laboratoria światła i precyzji
              </h3>
              <p className="mt-6 text-lg text-white/70">
                Zespoły inżynierskie Light 1 projektują rozwiązania, które
                łączą fotonikę, automatyzację i zrównoważone systemy energii.
                Growspec™ jest rdzeniem agritech: kontroluje spektrum, wilgotność
                i zasilanie dla maksymalnej wydajności upraw.
              </p>
            </div>
            <div className="flex-1 space-y-8">
              <div className="rounded-3xl border border-neon-green/40 bg-[#071c0e]/80 p-8 shadow-[0_0_35px_rgba(139,255,155,0.16)]">
                <h4 className="font-mono text-sm uppercase tracking-[0.35em] text-neon-green">
                  Growspec™ Mission Deck
                </h4>
                <ul className="mt-6 space-y-3 text-white/75">
                  <li>• Spektrum LED zieleni 520-560 nm dopasowane do faz wzrostu</li>
                  <li>• Autonomiczna optymalizacja wody i składników w czasie rzeczywistym</li>
                  <li>• Integracja z dronami analitycznymi i mapowaniem hiperspektralnym</li>
                </ul>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  {
                    label: "LED Matrix Drive",
                    detail:
                      "Modułowe platformy oświetlenia adaptacyjnego dla e-mobility i inteligentnych flot."
                  },
                  {
                    label: "Pulse Propulsion",
                    detail:
                      "Systemy odzysku energii hamowania kalibrowane przez algorytmy uczenia maszynowego."
                  },
                  {
                    label: "Agritech Vault",
                    detail:
                      "Baza danych agronomicznych z kontrolą jakości i śledzeniem partii."
                  },
                  {
                    label: "Photonics AI Core",
                    detail:
                      "Silnik predykcyjny optymalizujący oświetlenie, zużycie energii i planowanie mocy."
                  }
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-white/10 bg-white/5 p-6"
                  >
                    <h5 className="text-sm uppercase tracking-[0.3em] text-neon-blue">
                      {item.label}
                    </h5>
                    <p className="mt-3 text-sm text-white/70">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reach" className="relative bg-night/80">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <span className="text-xs uppercase tracking-[0.35em] text-neon-cyan">
            Global Reach
          </span>
          <h3 className="mt-6 text-3xl font-semibold text-white">
            LightSphere — sieć operacyjna wysokiej sprawczości
          </h3>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h4 className="text-sm uppercase tracking-[0.3em] text-white/50">
                Ekspansja geograficzna
              </h4>
              <ul className="mt-6 space-y-4 text-white/70">
                <li>
                  • Ameryka Północna: Montreal (R&D), Austin (automotive lab),
                  Seattle (AI Command)
                </li>
                <li>
                  • Europa: Warszawa (HQ), Monachium (automotive alliances),
                  Rotterdam (logistyka i energia)
                </li>
                <li>
                  • Azja: Singapur (fintech & partnerstwa), Shenzhen (hardware),
                  Tokio (foresight lab)
                </li>
                <li>
                  • Bliski Wschód: Dubaj (energia odnawialna i agritech)
                </li>
                <li>
                  • Ameryka Południowa: São Paulo (agritech deployment)
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-night/70 p-8">
              <h4 className="font-mono text-sm uppercase tracking-[0.35em] text-neon-blue">
                Partner Grid
              </h4>
              <p className="mt-4 text-white/70">
                LightSphere integruje węzły partnerskie, które dzielą te same
                protokoły jakości i interoperacyjne API. Każda jednostka
                otrzymuje dostęp do centralnego repozytorium danych, programu
                wdrożeń i zasobów kapitałowych.
              </p>
              <div className="mt-8 grid gap-4 text-sm text-white/60 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="font-mono text-xs uppercase tracking-[0.35em] text-neon-blue">
                    24/7 COMMAND
                  </span>
                  <p className="mt-2">
                    Monitorowanie operacji z wykorzystaniem integracji IoT i
                    satelitarnych.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <span className="font-mono text-xs uppercase tracking-[0.35em] text-neon-blue">
                    ESG CORE
                  </span>
                  <p className="mt-2">
                    Raportowanie zrównoważone z harmonizacją z CSRD i SASB.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-14 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.35em]">
              Light 1 Executive Layer
            </span>
            <p className="mt-3 text-white/60">
              Tomasz Władysław Barczyk — globalna orkiestracja światła, energii
              i inteligencji.
            </p>
          </div>
          <div className="flex gap-6">
            <Link
              href="#vision"
              className="transition-colors hover:text-neon-cyan"
            >
              Vision Stack
            </Link>
            <Link
              href="#innovation"
              className="transition-colors hover:text-neon-cyan"
            >
              Tech Labs
            </Link>
            <Link
              href="#reach"
              className="transition-colors hover:text-neon-cyan"
            >
              Global Grid
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
