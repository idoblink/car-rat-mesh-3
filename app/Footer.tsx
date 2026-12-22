import Link from "next/link";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <>
      {/* bold CTA stripe */}
      <section className="bg-charcoal text-cream px-5 md:px-8 py-20 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <p className="micro-label !text-stone-light !mb-5">
              ready?
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-serif italic text-4xl md:text-6xl lg:text-7xl leading-[0.95] max-w-4xl mb-10">
              Your car has a rat problem.
              <br />
              <span className="text-amber">Let&apos;s fix that.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <div className="flex flex-wrap gap-4 items-center">
              <Link href="/book" className="btn btn-primary">
                Book a service →
              </Link>
              <a href="tel:08618345804" className="btn btn-outline-light">
                or just call — 086183 45804
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="bg-charcoal border-t border-charcoal-light text-stone px-5 md:px-8 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <span className="font-serif italic text-xl text-cream">Car Rat Protection Bangalore</span>
            <p className="text-xs mt-2 text-stone leading-relaxed">
              Door-to-door car rat meshing across West &amp; North-West Bengaluru. Open 9 AM – 9 PM, 7 days a week.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[0.8rem] tracking-wide">
            <Link href="/" className="hover:text-cream transition-colors duration-200">home</Link>
            <Link href="/services" className="hover:text-cream transition-colors duration-200">services</Link>
            <Link href="/contact" className="hover:text-cream transition-colors duration-200">contact</Link>
            <Link href="/book" className="hover:text-cream transition-colors duration-200">book</Link>
          </nav>

          <div className="text-sm space-y-2">
            <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-amber mb-2">Contact Us</p>
            <a href="tel:08618345804" className="flex items-center gap-2 hover:text-amber transition-colors duration-200">
              <span>✆</span> <span className="text-cream font-medium">086183 45804</span>
            </a>
            <a
              href="https://wa.me/918618345804"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-amber transition-colors duration-200"
            >
              <span>💬</span> <span>WhatsApp Chat</span>
            </a>
            <a href="mailto:prasad22poojary@gmail.com" className="flex items-center gap-2 hover:text-amber transition-colors duration-200">
              <span>✉</span> <span>prasad22poojary@gmail.com</span>
            </a>
            <p className="flex items-center gap-2">
              <span>📍</span> <span>81, A Block, II Stage, Annapurneshwari Nagar, Bengaluru, Karnataka 560091</span>
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-5 border-t border-charcoal-light text-[0.65rem] text-stone tracking-wider uppercase">
          © {new Date().getFullYear()} Car Rat Protection Bangalore. All rights reserved.
        </div>
      </footer>
    </>
  );
}
