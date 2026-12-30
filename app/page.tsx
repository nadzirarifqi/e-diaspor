import { Navbar } from "@/components/Navbar";
import { EcosystemHeroCard, TopographicBackdrop } from "@/components/EcosystemDiagram";
import { RoadmapSection } from "@/components/RoadmapSection";
import { Footer } from "@/components/Footer";
import {
  ArrowRightIcon,
  BookIcon,
  BuildingIcon,
  CheckIcon,
  CpuIcon,
  GlobeIcon,
  GraduationIcon,
  LayersIcon,
  MapPinIcon,
  MegaphoneIcon,
  NetworkIcon,
  SparklesIcon,
  TargetIcon,
  TrendingIcon,
  UsersIcon,
  WalletIcon,
} from "@/components/Icons";
import {
  CHALLENGES,
  ECOSYSTEM_COMPONENTS,
  INCUBATOR_CLUSTERS,
  KPI_INDICATORS,
  MAIN_GOAL,
  PARTNERS,
  PRIORITY_ACTIONS,
  PROGRAM_META,
  STAKEHOLDERS,
  SUPPORT_PROGRAMS,
} from "@/lib/program-data";

const ACTION_ICONS = {
  building: BuildingIcon,
  layers: LayersIcon,
  globe: GlobeIcon,
  users: UsersIcon,
  cpu: CpuIcon,
  trending: TrendingIcon,
};

const ECOSYSTEM_ICONS = {
  network: NetworkIcon,
  sparkles: SparklesIcon,
  book: BookIcon,
};

const SUPPORT_ICONS = {
  wallet: WalletIcon,
  graduation: GraduationIcon,
  megaphone: MegaphoneIcon,
};

const HERO_FACTS = [
  { value: "1 Tahun", label: "Periode Jan – Des 2027" },
  { value: "6 Aksi", label: "Dari 12 Aksi Prioritas" },
  { value: "4 Kuartal", label: "15 Kegiatan Roadmap" },
  { value: "5 KPI", label: "Indikator Keberhasilan" },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          id="beranda"
          className="relative overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 text-cream"
        >
          <div className="bg-hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
          <TopographicBackdrop />
          <div
            className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-emerald-accent/20 blur-[110px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-gold-500/15 blur-[110px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 backdrop-blur-xs">
                  <span className="h-2 w-2 rounded-full bg-gold-500" aria-hidden="true" />
                  <span className="text-[12.5px] font-semibold tracking-wide text-gold-100">
                    {PROGRAM_META.badge}
                  </span>
                  <span className="text-white/30" aria-hidden="true">•</span>
                  <span className="font-mono text-[12px] text-white/80">
                    {PROGRAM_META.period}
                  </span>
                </div>

                <h1 className="mt-7 font-serif text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight text-white leading-[1.06]">
                  {PROGRAM_META.title}
                </h1>

                <p className="mt-3 font-serif italic text-xl sm:text-2xl text-gold-100/95 leading-snug">
                  {PROGRAM_META.subtitle}
                </p>

                <p className="mt-6 max-w-2xl text-[16px] sm:text-[17px] leading-[1.7] text-white/80">
                  Integrasi pembangunan ekosistem fisik di tingkat desa dengan platform digital{" "}
                  <strong className="font-semibold text-white">e-desipor</strong>{" "}
                  (<em>{PROGRAM_META.platformFull}</em>), penguatan kapasitas sumber daya manusia, dan kecerdasan buatan (AI) untuk mencetak model percontohan desa ekspor yang berkelanjutan dan siap direplikasi secara nasional.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#roadmap"
                    className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-[14.5px] font-semibold text-forest-950 transition-all hover:bg-white hover:shadow-[0_10px_28px_rgba(0,0,0,0.22)]"
                  >
                    Jelajahi Roadmap 2027
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="#e-desipor"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-6 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-all hover:bg-white/15 hover:border-white/40"
                  >
                    Kenali e-desipor
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-8 sm:grid-cols-4">
                  {HERO_FACTS.map((fact) => (
                    <div key={fact.label}>
                      <p className="font-serif text-2xl sm:text-[26px] font-semibold text-white">
                        {fact.value}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-white/68">{fact.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <EcosystemHeroCard />
              </div>
            </div>
          </div>
        </section>

        {/* TENTANG & TUJUAN UTAMA */}
        <section id="tentang" className="relative py-20 sm:py-28 bg-canvas bg-grain-subtle">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                  Latar Belakang &amp; Konteks
                </span>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-forest-950 leading-[1.16]">
                  Menjawab tantangan produk desa menembus pasar internasional
                </h2>
                <p className="mt-5 text-[16px] leading-[1.75] text-ink-secondary">
                  Desa memiliki potensi sumber daya alam, komoditas unggulan, serta kearifan lokal yang besar untuk bersaing di pasar global. Untuk mewujudkannya, empat tantangan utama perlu dijembatani secara terintegrasi:
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {CHALLENGES.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-line bg-surface p-5 shadow-[0_2px_12px_rgba(17,34,25,0.03)]"
                    >
                      <span className="font-mono text-[11.5px] font-semibold text-gold-600">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 text-[15.5px] font-bold text-forest-950">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-6 lg:pt-8">
                <div className="rounded-3xl border border-forest-800 bg-forest-900 p-8 sm:p-10 text-cream shadow-[0_20px_56px_rgba(13,51,34,0.16)]">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-accent/30 text-gold-100 ring-1 ring-white/15">
                    <TargetIcon className="h-5 w-5" />
                  </div>
                  <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.16em] text-gold-100/85">
                    Tujuan Utama
                  </p>
                  <p className="mt-3 font-serif text-xl sm:text-[25px] font-medium leading-[1.45] text-white">
                    {MAIN_GOAL.summary}
                  </p>

                  <div className="mt-8 border-t border-white/12 pt-6">
                    <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-white/60">
                      Empat Elemen Terhubung
                    </p>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {MAIN_GOAL.pillars.map((pillar) => (
                        <li
                          key={pillar}
                          className="flex items-center gap-2.5 text-[14px] text-white/90"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-accent/40 text-gold-100">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sage-border bg-sage-wash px-6 py-4">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wide text-forest-800">
                      Penyelarasan Strategis
                    </p>
                    <p className="mt-0.5 text-[14px] font-medium text-forest-950">
                      {PROGRAM_META.framework}
                    </p>
                  </div>
                  <a
                    href="#aksi-prioritas"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-forest-800 hover:text-forest-950 transition-colors"
                  >
                    Lihat 6 Aksi
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6 AKSI PRIORITAS */}
        <section id="aksi-prioritas" className="py-20 sm:py-28 bg-surface border-y border-line">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                {PROGRAM_META.framework}
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-forest-950 leading-[1.15]">
                Fokus implementasi 6 aksi prioritas
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-secondary">
                Program Desa Siap Ekspor secara langsung mengimplementasikan enam aksi prioritas yang saling menguatkan dalam kerangka <em>12 Aksi Prioritas Bangun Desa Bangun Indonesia</em>.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PRIORITY_ACTIONS.map((action) => {
                const Icon = ACTION_ICONS[action.icon];
                return (
                  <article
                    key={action.code}
                    className="group flex flex-col rounded-3xl border border-line bg-canvas/55 p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-accent/40 hover:bg-surface hover:shadow-[0_14px_36px_rgba(13,51,34,0.07)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-forest-900 px-3 py-1 font-mono text-[12px] font-semibold text-gold-100">
                        {action.code}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sage-wash text-forest-800 transition-colors group-hover:bg-forest-900 group-hover:text-cream">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-6 text-[18px] font-bold leading-snug text-forest-950">
                      {action.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-secondary">
                      {action.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EKOSISTEM e-desipor & 3 KLASTER INKUBATOR */}
        <section
          id="e-desipor"
          className="relative overflow-hidden py-20 sm:py-28 bg-forest-950 text-cream"
        >
          <div className="bg-hero-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-accent/20 blur-[130px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-100/90">
                  Ekosistem Digital &amp; Hilirisasi
                </span>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white leading-[1.15]">
                  Platform terintegrasi e-desipor
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-white/75">
                  <em>Ekosistem Desa Siap Ekspor</em> memadukan pendataan rantai pasok desa, kecerdasan buatan (AI), dan pembelajaran digital mandiri agar model desa ekspor terkelola berbasis data dan mudah direplikasi.
                </p>
              </div>
              <div className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-[12px] text-gold-100 w-fit">
                MVP (Q1) → AI (Q3) → LMS (Q4)
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {ECOSYSTEM_COMPONENTS.map((comp) => {
                const Icon = ECOSYSTEM_ICONS[comp.icon];
                return (
                  <article
                    key={comp.title}
                    className="flex flex-col rounded-3xl border border-white/12 bg-white/[0.05] p-7 sm:p-8 backdrop-blur-xs transition-colors hover:border-gold-500/40 hover:bg-white/[0.08]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-accent/30 text-gold-100 ring-1 ring-white/15">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-mono text-[11.5px] text-white/65">
                        {comp.tag}
                      </span>
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-semibold text-white">
                      {comp.title}
                    </h3>
                    <p className="mt-1 text-[13px] font-medium text-gold-100/85">
                      {comp.subtitle}
                    </p>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-white/76">
                      {comp.description}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {comp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] text-white/88"
                        >
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-100" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            {/* 3 Klaster Inkubator */}
            <div className="mt-14 rounded-3xl border border-white/12 bg-forest-900/75 p-7 sm:p-9 lg:p-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-6">
                <div>
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-gold-100/85">
                    Inkubator Bisnis &amp; Pelatihan Teknis • Kuartal 2
                  </p>
                  <h3 className="mt-1 font-serif text-2xl sm:text-[28px] font-semibold text-white">
                    Tiga klaster utama penguatan usaha desa
                  </h3>
                </div>
                <span className="text-[13px] text-white/65">
                  Hulu • Hilirisasi • Ekonomi Sirkular
                </span>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {INCUBATOR_CLUSTERS.map((cluster) => (
                  <div key={cluster.step} className="relative flex flex-col">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[12px] font-semibold text-gold-100">
                        {cluster.step}
                      </span>
                      <span className="rounded-full border border-emerald-accent/50 bg-emerald-accent/20 px-2.5 py-0.5 text-[11.5px] font-semibold text-emerald-100">
                        {cluster.label}
                      </span>
                    </div>
                    <h4 className="mt-3 text-[17px] font-bold text-white">
                      {cluster.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/72">
                      {cluster.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ROADMAP & MATRIKS TIMELINE */}
        <RoadmapSection />

        {/* INDIKATOR KEBERHASILAN UTAMA (KPI) */}
        <section id="kpi" className="py-20 sm:py-28 bg-surface border-y border-line">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                  Indikator Keberhasilan Utama
                </span>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-forest-950 leading-[1.15]">
                  Target capaian Tahun 1
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-secondary">
                  Lima indikator utama yang mengukur kesiapan kelembagaan, operasional digital, kapasitas hilirisasi, kinerja ekspor, hingga kesiapan replikasi.
                </p>
              </div>
              <span className="font-mono text-[12.5px] text-ink-muted">
                KPI • Januari – Desember 2027
              </span>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
              {KPI_INDICATORS.map((kpi) => (
                <article
                  key={kpi.number}
                  className="flex flex-col rounded-3xl border border-sage-border bg-canvas/65 p-6 transition-colors hover:bg-sage-wash/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-semibold text-gold-600">
                      {kpi.number}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-accent" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-[16px] font-bold text-forest-950">
                    {kpi.category}
                  </h3>
                  <p className="mt-1.5 inline-flex w-fit rounded-lg bg-forest-900/8 px-2.5 py-1 font-mono text-[11.5px] font-semibold text-forest-800">
                    {kpi.metric}
                  </p>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-ink-secondary">
                    {kpi.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PERAN KEMITRAAN STRATEGIS */}
        <section id="kemitraan" className="py-20 sm:py-28 bg-canvas bg-grain-subtle">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                Konsorsium Kerja Sama Strategis
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-forest-950 leading-[1.15]">
                Pembagian peran strategis kemitraan
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-secondary">
                Sinergi antara pemberdayaan kelembagaan dan pengawalan standar ekspor dengan pengembangan teknologi platform digital, pemetaan potensi, serta inkubasi bisnis global.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {PARTNERS.map((partner, idx) => (
                <article
                  key={partner.name}
                  className={`flex flex-col rounded-3xl border p-8 sm:p-10 ${
                    idx === 0
                      ? "border-forest-800 bg-forest-900 text-cream shadow-[0_18px_48px_rgba(13,51,34,0.14)]"
                      : "border-line bg-surface text-ink shadow-[0_4px_24px_rgba(17,34,25,0.04)]"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-6 border-current/12">
                    <div>
                      <p
                        className={`font-mono text-[11.5px] uppercase tracking-[0.15em] ${
                          idx === 0 ? "text-gold-100/85" : "text-gold-600"
                        }`}
                      >
                        Mitra Konsorsium 0{idx + 1}
                      </p>
                      <h3
                        className={`mt-1.5 font-serif text-2xl sm:text-3xl font-semibold ${
                          idx === 0 ? "text-white" : "text-forest-950"
                        }`}
                      >
                        {partner.name}
                      </h3>
                    </div>
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-left sm:text-right ${
                        idx === 0
                          ? "bg-white/[0.08] ring-1 ring-white/12"
                          : "bg-sage-wash ring-1 ring-sage-border"
                      }`}
                    >
                      <p
                        className={`text-[14px] font-bold ${
                          idx === 0 ? "text-white" : "text-forest-950"
                        }`}
                      >
                        {partner.leader}
                      </p>
                      <p
                        className={`text-[12px] ${
                          idx === 0 ? "text-gold-100/85" : "text-emerald-accent font-medium"
                        }`}
                      >
                        {partner.roleTitle}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-7 space-y-3.5 flex-1">
                    {partner.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            idx === 0
                              ? "bg-emerald-accent/40 text-gold-100"
                              : "bg-sage-wash text-forest-800"
                          }`}
                        >
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className={idx === 0 ? "text-white/88" : "text-ink-secondary"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {partner.address && (
                    <div className="mt-8 flex items-start gap-3 rounded-2xl border border-sage-border bg-canvas p-4 text-[13.5px] leading-relaxed text-ink-secondary">
                      <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent" />
                      <span>
                        <strong className="font-semibold text-forest-950">Alamat:</strong>{" "}
                        {partner.address}
                      </span>
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Stakeholder strip */}
            <div className="mt-10 rounded-3xl border border-sage-border bg-sage-wash/75 p-6 sm:p-8">
              <p className="text-center font-mono text-[11.5px] uppercase tracking-[0.16em] text-forest-800">
                Sinergi Pemangku Kepentingan Ekosistem
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                {STAKEHOLDERS.map((stakeholder) => (
                  <span
                    key={stakeholder}
                    className="rounded-full border border-sage-border bg-surface px-4 py-2 text-[13.5px] font-semibold text-forest-950 shadow-[0_1px_4px_rgba(17,34,25,0.03)]"
                  >
                    {stakeholder}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* KEGIATAN PENDUKUNG PARALEL */}
        <section id="pendukung" className="py-20 sm:py-28 bg-surface border-t border-line">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                Kegiatan Pendukung Paralel Sepanjang Tahun
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-forest-950 leading-[1.15]">
                Pembiayaan, talenta kampus &amp; publikasi berkala
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-secondary">
                Tiga kegiatan pendukung dilaksanakan secara paralel untuk memastikan kelancaran operasional, pembiayaan berkelanjutan, regenerasi pelaku usaha, serta perluasan dampak program.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {SUPPORT_PROGRAMS.map((program) => {
                const Icon = SUPPORT_ICONS[program.icon];
                return (
                  <article
                    key={program.number}
                    className="flex flex-col rounded-3xl border border-line bg-canvas/60 p-7 sm:p-8"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-900 text-gold-100">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[12px] font-semibold text-gold-600">
                        {program.number}
                      </span>
                    </div>
                    <h3 className="mt-6 text-[20px] font-bold text-forest-950 leading-snug">
                      {program.title}
                    </h3>
                    <p className="mt-1 text-[13px] font-medium text-emerald-accent">
                      {program.subtitle}
                    </p>
                    <p className="mt-3.5 text-[14.5px] leading-relaxed text-ink-secondary">
                      {program.description}
                    </p>

                    <div className="mt-6 border-t border-line pt-5 flex-1">
                      <ul className="space-y-2.5">
                        {program.sources.map((src) => (
                          <li
                            key={src}
                            className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                              aria-hidden="true"
                            />
                            <span>{src}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
