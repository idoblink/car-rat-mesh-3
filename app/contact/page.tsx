import type { Metadata } from "next";
import Reveal from "../Reveal";
import GpsMap from "./GpsMap";
import { BASE_LOCATION, BUSINESS_CATEGORIES, SERVICE_AREAS } from "../data/serviceAreas";

export const metadata: Metadata = {
  title: "Contact & Service Areas",
  description:
    "Get in touch with Car Rat Protection Bangalore. Call 086183 45804 — open 9 AM to 9 PM, 7 days a week. Door-to-door car rat meshing across West and North-West Bengaluru.",
};

export default function Contact() {
  return (
    <div className="page-top">
      <section className="px-5 md:px-8 pt-20 pb-14 md:pt-32 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <p className="micro-label hero-enter">get in touch</p>
          <h1 className="font-serif italic text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight hero-enter hero-enter-delay-1">
            Talk to us
          </h1>
        </div>
      </section>

      <section className="px-5 md:px-8 pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.25fr] gap-14 md:gap-20 items-start">
          {/* left — contact details */}
          <div className="space-y-12">
            <Reveal>
              <div>
                <h2 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal mb-5">
                  Call us
                </h2>
                <a
                  href="tel:08618345804"
                  className="font-serif italic text-4xl md:text-5xl text-charcoal hover:text-amber transition-colors duration-300"
                >
                  086183 45804
                </a>
                <p className="text-stone text-[0.9rem] mt-3 font-light">
                  Tap to call. Open 9 AM to 9 PM, 7 days a week.
                </p>
              </div>
            </Reveal>

            <Reveal delay={50}>
              <div>
                <h2 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal mb-5">
                  WhatsApp
                </h2>
                <a
                  href="https://wa.me/918618345804"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-charcoal text-lg hover:text-amber transition-colors duration-300 underline underline-offset-4 hover:no-underline"
                >
                  Chat on WhatsApp →
                </a>
                <p className="text-stone text-[0.9rem] mt-3 font-light">
                  Message us directly on WhatsApp at 086183 45804.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div>
                <h2 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal mb-5">
                  Email
                </h2>
                <a
                  href="mailto:prasad22poojary@gmail.com"
                  className="text-charcoal text-lg hover:text-amber transition-colors duration-300 break-all"
                >
                  prasad22poojary@gmail.com
                </a>
                <p className="text-stone text-[0.9rem] mt-3 font-light">
                  For bookings, use the{" "}
                  <a href="/book" className="text-amber underline underline-offset-4 hover:no-underline">
                    booking form
                  </a>{" "}
                  — it&apos;s faster.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div>
                <h2 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal mb-5">
                  Hours
                </h2>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="pill pill--amber">9 AM – 9 PM</span>
                  <span className="text-stone text-[0.9rem] font-light">
                    Monday to Sunday (09:00–21:00), 7 days a week.
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div>
                <h2 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal mb-5">
                  Base location
                </h2>
                <p className="text-charcoal text-[0.95rem] leading-relaxed">
                  {BASE_LOCATION.address}
                </p>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="border-t border-stone-light/40 pt-10">
                <p className="micro-label">about us</p>
                <p className="text-stone leading-relaxed text-[1.05rem]">
                  Car Rat Protection Bangalore delivers 100% mobile, door-to-door
                  car rat meshing from our Nagarbhavi base across West and
                  North-West Bengaluru, serving Vijayanagar, Chandra Layout,
                  Basaveshwaranagar, Rajajinagar, Malleswaram, and Sadashivanagar.
                  Open 7 days a week from 9 AM to 9 PM, our technicians arrive at
                  your home or apartment parking to install rust-proof SS 304
                  stainless steel wire mesh around engine bays, wiring harnesses,
                  AC intake vents, and bumper gaps. Rodents chewing modern wiring
                  harnesses, brake lines, and sensors can trigger repair bills
                  exceeding ₹80,000. Our screw-free, non-invasive installations
                  block rats permanently while preserving full airflow and vehicle
                  warranties. Book reliable on-site engine protection today!
                </p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {BUSINESS_CATEGORIES.map((category) => (
                    <span key={category} className="pill text-[0.65rem]">
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={350}>
              <div className="bg-cream-dark p-7 rounded-sm border border-stone-light/30">
                <h3 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal mb-4">
                  Doorstep Service Areas ({SERVICE_AREAS.length} Active Hubs)
                </h3>
                <p className="text-stone text-[0.95rem] leading-relaxed mb-6 font-light">
                  We travel to you anywhere across West &amp; North-West Bengaluru and the following designated service areas:
                </p>
                <ul className="space-y-2.5 text-[0.85rem] text-charcoal font-medium">
                  {SERVICE_AREAS.map((area) => (
                    <li key={area.id} className="flex items-start gap-2.5">
                      <span className="text-amber mt-0.5">✓</span>
                      <div>
                        <span className="text-charcoal font-semibold">{area.name}</span>
                        <p className="text-stone text-[0.75rem] font-normal">{area.fullAddress}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* right — GPS Map area */}
          <div className="space-y-8">
            <Reveal delay={150}>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-[0.7rem] font-semibold uppercase tracking-widest text-charcoal">
                    GPS Coverage Map
                  </h2>
                  <span className="text-[0.7rem] text-stone">Real-Time Service Locator</span>
                </div>
                <GpsMap />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
