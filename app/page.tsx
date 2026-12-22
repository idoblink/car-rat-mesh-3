import Link from "next/link";
import Reveal from "./Reveal";
import Slideshow from "./Slideshow";
import { SERVICE_AREAS } from "./data/serviceAreas";

export default function Home() {
  return (
    <div className="page-top">
      {/* hero */}
      <section className="px-5 md:px-8 pt-20 pb-24 md:pt-32 md:pb-40">
        <div className="max-w-7xl mx-auto">
          <p className="micro-label hero-enter">door-to-door service · west &amp; north-west bengaluru</p>
          <h1 className="font-serif italic text-6xl md:text-8xl lg:text-[9rem] leading-[0.9] tracking-tight max-w-5xl mt-5 hero-enter hero-enter-delay-1">
            We come to
            <span className="text-amber"> you.</span>
          </h1>
          <p className="mt-4 md:mt-5 text-amber font-semibold text-xl md:text-2xl tracking-wide hero-enter hero-enter-delay-1">
            📍 Serving {SERVICE_AREAS.length} Key Areas Across West &amp; North-West Bengaluru
          </p>
          <p className="mt-5 md:mt-6 text-stone text-lg md:text-xl max-w-xl leading-relaxed font-light hero-enter hero-enter-delay-2">
            Car Rat Protection Bangalore delivers 100% mobile, door-to-door car rat meshing
            from our Nagarbhavi base. Open 7 days a week from 9 AM to 9 PM — rust-proof SS 304
            wire mesh installed right at your home or apartment parking.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 items-center hero-enter hero-enter-delay-3">
            <Link href="/book" className="btn btn-primary">
              Book a service →
            </Link>
            <Link href="/contact" className="btn btn-outline">
              View GPS Service Areas
            </Link>
          </div>
        </div>
      </section>

      {/* trust strip */}
      <section className="border-y border-stone-light/40 px-5 md:px-8 py-7">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 md:gap-4">
          <Reveal delay={0}><span className="pill pill--amber">📍 {SERVICE_AREAS.length} bengaluru areas</span></Reveal>
          <Reveal delay={80}><span className="pill pill--amber">9 AM – 9 PM · 7 days</span></Reveal>
          <Reveal delay={160}><span className="pill">door-to-door</span></Reveal>
          <Reveal delay={240}><span className="pill">ss 304 wire mesh</span></Reveal>
          <Reveal delay={320}>
            <a href="tel:08618345804" className="pill pill--amber">
              ✆ 086183 45804
            </a>
          </Reveal>
        </div>
      </section>

      {/* what we do */}
      <section className="px-5 md:px-8 py-20 md:py-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1.5fr] gap-14 md:gap-24 items-start">
          <Reveal>
            <div>
              <p className="micro-label">what we do</p>
              <div className="accent-line" />
              <h2 className="font-serif italic text-4xl md:text-5xl leading-[0.95]">
                Rat damage is no joke.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="space-y-6 text-stone leading-relaxed text-[1.05rem]">
              <p>
                Rodents chewing modern wiring harnesses, brake lines, and sensors
                can trigger repair bills exceeding ₹80,000.
              </p>
              <p>
                Our technicians install rust-proof SS 304 stainless steel wire mesh
                around engine bays, wiring harnesses, AC intake vents, and bumper gaps.
                Our screw-free, non-invasive installations block rats permanently while
                preserving full airflow and vehicle warranties.
              </p>
              <p>
                Car Rat Protection Bangalore delivers{" "}
                <strong className="text-charcoal font-semibold">
                  100% mobile, door-to-door car rat meshing
                </strong>{" "}
                from our Nagarbhavi base across West and North-West Bengaluru, serving
                Vijayanagar, Chandra Layout, Basaveshwaranagar, Rajajinagar,
                Malleswaram, and Sadashivanagar. Open 7 days a week from 9 AM to 9 PM —
                book reliable on-site engine protection today!
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* slideshow */}
      <Slideshow />

      {/* service areas strip */}
      <section className="px-5 md:px-8 py-20 bg-cream-dark/50 border-t border-stone-light/30">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="micro-label">door-to-door coverage</p>
            <div className="accent-line" />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="font-serif italic text-4xl md:text-5xl leading-[0.95]">
                  Active Service Areas
                </h2>
                <p className="text-stone mt-3 text-[1rem]">
                  Covering {SERVICE_AREAS.length} primary service zones across West &amp; North-West Bengaluru with real-time GPS tracking.
                </p>
              </div>
              <Link href="/contact" className="btn btn-outline text-xs">
                Explore on GPS Map →
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3">
            {SERVICE_AREAS.map((area, idx) => (
              <Reveal key={area.id} delay={idx * 30}>
                <div className="bg-cream p-3.5 rounded-sm border border-stone-light/30 hover:border-amber transition-colors">
                  <span className="text-amber text-xs">📍</span>
                  <p className="font-medium text-xs text-charcoal mt-1 truncate">{area.name}</p>
                  <p className="text-[0.65rem] text-stone truncate mt-0.5">{area.shortDesc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* how it works — quick steps */}
      <section className="bg-charcoal text-cream px-5 md:px-8 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="micro-label !text-stone-light">how it works</p>
            <h2 className="font-serif italic text-4xl md:text-5xl mb-16">
              Three steps. That&apos;s it.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-12 md:gap-20">
            {[
              {
                num: "01",
                title: "You book",
                desc: "Fill out the form or call us. Tell us your car, your address, and when works for you.",
              },
              {
                num: "02",
                title: "We show up",
                desc: "Our tech comes to your doorstep with everything needed. No prior prep on your end.",
              },
              {
                num: "03",
                title: "Car's protected",
                desc: "Mesh installed, tested, done. Usually takes under 2 hours. You get on with your life.",
              },
            ].map((step, i) => (
              <Reveal key={step.num} delay={i * 120}>
                <div className="step-card group">
                  <span className="step-num">{step.num}</span>
                  <h3 className="font-serif italic text-2xl mt-3 mb-4">{step.title}</h3>
                  <p className="text-stone-light text-[0.9rem] leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* bottom nudge */}
      <section className="px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
          <Reveal>
            <div>
              <p className="micro-label">don&apos;t wait for the damage</p>
              <div className="accent-line" />
              <h2 className="font-serif italic text-3xl md:text-4xl lg:text-5xl leading-[0.95] max-w-xl">
                Prevention costs less than repair.
                <br />
                <span className="text-stone">Always does.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Link href="/book" className="btn btn-primary shrink-0">
              Book now →
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
