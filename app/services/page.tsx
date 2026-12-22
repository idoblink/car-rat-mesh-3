import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Car rat meshing — rust-proof SS 304 stainless steel wire mesh installation at your doorstep across West & North-West Bengaluru. Open 9 AM to 9 PM, 7 days a week.",
};

export default function Services() {
  return (
    <div className="page-top">
      <section className="px-5 md:px-8 pt-20 pb-14 md:pt-32 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <p className="micro-label hero-enter">services</p>
          <h1 className="font-serif italic text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight hero-enter hero-enter-delay-1">
            What we offer
          </h1>
        </div>
      </section>

      {/* primary service */}
      <section className="px-5 md:px-8 pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="border-t border-stone-light/40 pt-12 grid md:grid-cols-[1.2fr_1fr] gap-14 md:gap-24">
            <div>
              <Reveal>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="pill pill--amber text-[0.65rem]">primary service</span>
                  <span className="pill text-[0.65rem]">door-to-door</span>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="accent-line" />
                <h2 className="font-serif italic text-4xl md:text-5xl leading-[0.95] mb-8">
                  Car Rat Meshing
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <div className="space-y-5 text-stone leading-relaxed text-[1.05rem]">
                  <p>
                    Rust-proof SS 304 stainless steel wire mesh installed around
                    your engine bay, wiring harnesses, AC intake vents, and bumper
                    gaps to physically block rats permanently.
                  </p>
                  <p>
                    Unlike sprays and repellents that wear off, our screw-free,
                    non-invasive installation is a one-time physical barrier. It
                    preserves full airflow, vehicle warranties, and easy access
                    for regular servicing.
                  </p>
                  <p>
                    <strong className="text-charcoal font-semibold">
                      100% mobile, done at your location.
                    </strong>{" "}
                    Our technicians arrive at your home or apartment parking from
                    our Nagarbhavi base across West and North-West Bengaluru.
                    Park it, we handle the rest.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <Link
                  href="/book?service=rat-meshing"
                  className="btn btn-primary mt-10"
                >
                  Book this service →
                </Link>
              </Reveal>
            </div>

            <div className="space-y-8">
              <Reveal delay={100}>
                <div>
                  <h3 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal mb-4">
                    What&apos;s covered
                  </h3>
                  <ul className="space-y-3 text-stone text-[0.95rem]">
                    {[
                      "Engine bay perimeter mesh",
                      "AC intake vents & blower entry protection",
                      "Bumper gaps & underbody entry point sealing",
                      "Bonnet insulation guard",
                      "Wiring harness shielding",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 group">
                        <span className="text-amber mt-1 transition-transform duration-200 group-hover:translate-x-1">—</span>
                        <span className="group-hover:text-charcoal transition-colors duration-200">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="border-t border-stone-light/40 pt-8">
                  <h3 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal mb-4">
                    Good to know
                  </h3>
                  <ul className="space-y-3 text-stone text-[0.95rem]">
                    {[
                      "Takes about 1.5 – 2 hours depending on the car",
                      "Works on all car makes & models",
                      "Rust-proof SS 304 stainless steel wire mesh",
                      "Screw-free, non-invasive — preserves vehicle warranties",
                      "Open 9 AM – 9 PM, Monday to Sunday (7 days a week)",
                      "Doorstep service across 8 areas in West & North-West Bengaluru",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 group">
                        <span className="text-amber mt-1 transition-transform duration-200 group-hover:translate-x-1">—</span>
                        <span className="group-hover:text-charcoal transition-colors duration-200">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* why not DIY */}
      <section className="bg-charcoal text-cream px-5 md:px-8 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="micro-label !text-stone-light">why not diy</p>
            <h2 className="font-serif italic text-4xl md:text-5xl mb-10 max-w-2xl leading-[0.95]">
              Sure, you could buy mesh from the hardware store.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-10 md:gap-20 text-stone-light leading-relaxed text-[1.05rem] font-light">
            <Reveal delay={100}>
              <p>
                But getting the fit right matters. Too loose and rats squeeze
                through. Too tight and you restrict airflow, overheat the engine,
                or make it impossible for your regular mechanic to service the
                car without tearing everything out.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p>
                We&apos;ve done this hundreds of times across every make you can
                think of. We know which entry points rats actually use (hint:
                it&apos;s not always the obvious ones), and we fit the mesh so it
                stays put without rattling, sagging, or getting in the way.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* coming soon */}
      <section className="px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="micro-label">coming soon</p>
            <div className="accent-line" />
            <h2 className="font-serif italic text-3xl md:text-4xl mb-5">
              More services on the way
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-stone max-w-lg leading-relaxed text-[1.05rem] mb-8">
              We&apos;re exploring additional protective services for vehicles —
              underbody coating, cabin air filter upgrades, and more. For now,
              rat meshing is what we do best, and we&apos;d rather do one thing
              really well.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <Link href="/book" className="btn btn-outline">
              Book rat meshing →
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
