import { PROGRAM_META, PARTNERS, STAKEHOLDERS } from "@/lib/program-data";
import { BrandMark, MapPinIcon } from "./Icons";

export function Footer() {
  const inaConnext = PARTNERS[1];

  return (
    <footer className="bg-forest-950 text-cream border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10 text-forest-800 ring-1 ring-white/15 rounded-[10px]" />
              <div>
                <p className="text-[17px] font-bold tracking-tight text-white">
                  {PROGRAM_META.title}
                </p>
                <p className="font-mono text-[11.5px] text-gold-100/80">
                  {PROGRAM_META.platformFull} ({PROGRAM_META.platformName})
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-white/70">
              {PROGRAM_META.consortium}. Periode pelaksanaan {PROGRAM_META.period} untuk menghadirkan percontohan ekosistem ekspor berbasis desa yang terukur, modern, dan berkelanjutan.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {STAKEHOLDERS.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11.5px] text-white/75"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-gold-100/80">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
              <li>
                <a href="#tentang" className="hover:text-white transition-colors">
                  Tentang &amp; Tujuan
                </a>
              </li>
              <li>
                <a href="#aksi-prioritas" className="hover:text-white transition-colors">
                  6 Aksi Prioritas
                </a>
              </li>
              <li>
                <a href="#e-desipor" className="hover:text-white transition-colors">
                  Ekosistem e-desipor
                </a>
              </li>
              <li>
                <a href="#roadmap" className="hover:text-white transition-colors">
                  Roadmap &amp; Timeline
                </a>
              </li>
              <li>
                <a href="#kpi" className="hover:text-white transition-colors">
                  Indikator Keberhasilan (KPI)
                </a>
              </li>
              <li>
                <a href="#kemitraan" className="hover:text-white transition-colors">
                  Peran Kemitraan
                </a>
              </li>
              <li>
                <a href="#pendukung" className="hover:text-white transition-colors">
                  Kegiatan Pendukung
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-gold-100/80">
              Konsorsium &amp; Alamat
            </h3>
            <div className="mt-4 space-y-4">
              {PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <p className="text-[14.5px] font-semibold text-white">{partner.name}</p>
                  <p className="mt-0.5 text-[13px] text-white/70">
                    {partner.leader} — {partner.roleTitle}
                  </p>
                </div>
              ))}
              {inaConnext.address && (
                <div className="flex items-start gap-2.5 pt-1 text-[13px] leading-relaxed text-white/70">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-100/80" />
                  <span>
                    <strong className="font-medium text-white/90">
                      Alamat PT Ina Connext Indonesia:
                    </strong>{" "}
                    {inaConnext.address}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-[12.5px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2027 {PROGRAM_META.title} — ID SEED &amp; PT Ina Connext Indonesia.
          </p>
          <p className="font-mono text-[11.5px]">
            Periode Pelaksanaan: {PROGRAM_META.period}
          </p>
        </div>
      </div>
    </footer>
  );
}
