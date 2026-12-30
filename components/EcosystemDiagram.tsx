import { BuildingIcon, CpuIcon, GlobeIcon, LayersIcon, ArrowRightIcon } from "./Icons";

export function TopographicBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
      viewBox="0 0 1440 820"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path
        d="M-80 650C140 540 310 610 520 490C730 370 860 440 1080 300C1250 190 1370 210 1520 120"
        stroke="#7bc9a0"
        strokeWidth="1.2"
      />
      <path
        d="M-80 710C160 600 330 660 550 540C770 420 900 490 1120 350C1290 240 1400 260 1540 170"
        stroke="#7bc9a0"
        strokeWidth="1"
      />
      <path
        d="M-80 770C180 660 350 710 580 590C810 470 940 540 1160 400C1320 295 1430 310 1560 225"
        stroke="#d7a855"
        strokeWidth="0.9"
      />
      <path
        d="M120 -40C260 90 420 40 600 160C780 280 960 180 1160 110C1320 55 1410 40 1520 -20"
        stroke="#7bc9a0"
        strokeWidth="1"
      />
      <path
        d="M200 -40C330 60 480 20 650 130C820 240 990 150 1180 85C1330 32 1420 15 1540 -40"
        stroke="#d7a855"
        strokeWidth="0.8"
      />
      <circle cx="1080" cy="300" r="180" stroke="#7bc9a0" strokeWidth="0.7" strokeDasharray="6 8" />
      <circle cx="1080" cy="300" r="290" stroke="#7bc9a0" strokeWidth="0.5" strokeDasharray="4 10" />
    </svg>
  );
}

const FLOW_NODES = [
  {
    code: "01",
    label: "Potensi Lokal",
    detail: "Bahan baku & komoditas unggulan desa",
    icon: LayersIcon,
  },
  {
    code: "02",
    label: "Kelembagaan & Hilirisasi",
    detail: "BUM Desa, konsorsium, pengolahan & zero-waste",
    icon: BuildingIcon,
  },
  {
    code: "03",
    label: "Ekosistem Digital",
    detail: "Platform e-desipor, modul AI & Learning Platform",
    icon: CpuIcon,
  },
  {
    code: "04",
    label: "Pasar Ekspor Global",
    detail: "Kurasi mutu, trial shipment & ekspor reguler",
    icon: GlobeIcon,
  },
];

export function EcosystemHeroCard() {
  return (
    <div className="relative rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
      <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-100/85">
            Arsitektur Ekosistem
          </p>
          <p className="mt-1 font-serif text-2xl font-medium text-white">
            e-desipor
          </p>
        </div>
        <span className="rounded-full border border-gold-500/40 bg-gold-500/15 px-3 py-1 font-mono text-[11px] font-medium text-gold-100">
          Jan – Des 2027
        </span>
      </div>

      <div className="mt-6 space-y-3">
        {FLOW_NODES.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.code}>
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-forest-950/45 p-4 transition-colors hover:border-white/25 hover:bg-forest-950/65">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-accent/25 text-gold-100 ring-1 ring-white/15">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-gold-100/70">{node.code}</span>
                    <h3 className="text-[14.5px] font-semibold text-white">{node.label}</h3>
                  </div>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-white/72">
                    {node.detail}
                  </p>
                </div>
              </div>
              {index < FLOW_NODES.length - 1 && (
                <div className="flex justify-center py-1" aria-hidden="true">
                  <div className="h-3 w-px bg-gradient-to-b from-gold-500/60 to-white/20" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/12 pt-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-white/75">
          <span className="font-semibold text-white">ID SEED</span>
          <span className="text-gold-500">×</span>
          <span className="font-semibold text-white">PT Ina Connext Indonesia</span>
        </div>
        <a
          href="#roadmap"
          className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-gold-100 transition-colors hover:text-white"
        >
          Roadmap
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
