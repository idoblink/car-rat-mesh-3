"use client";

import { useState, useEffect, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Reveal from "../Reveal";
import { SERVICE_AREAS } from "../data/serviceAreas";

const services = [
  { value: "rat-meshing", label: "Car Rat Meshing" },
  { value: "consultation", label: "Consultation / Inspection" },
];

function BookingForm() {
  const searchParams = useSearchParams();
  const preselectService = searchParams.get("service");
  const preselectAddress = searchParams.get("address");

  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [selectedService, setSelectedService] = useState("rat-meshing");
  const [addressValue, setAddressValue] = useState("");

  useEffect(() => {
    if (preselectService && services.some((s) => s.value === preselectService)) {
      setSelectedService(preselectService);
    }
  }, [preselectService]);

  useEffect(() => {
    if (preselectAddress) {
      const match = SERVICE_AREAS.find(
        (a) => a.name.toLowerCase() === preselectAddress.toLowerCase() || a.id === preselectAddress
      );
      if (match) {
        setAddressValue(match.fullAddress);
      } else {
        setAddressValue(preselectAddress);
      }
    }
  }, [preselectAddress]);

  const todayStr = new Date().toISOString().split("T")[0];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("sending");

    const fd = new FormData(e.currentTarget);
    const serviceName = services.find((s) => s.value === fd.get("Service Requested"))?.label || fd.get("Service Requested");

    const payload = {
      customerName: fd.get("Customer Name"),
      phone: fd.get("Phone Number"),
      email: fd.get("Email Address"),
      vehicle: fd.get("Vehicle Make Model Year"),
      service: serviceName,
      preferredDate: fd.get("Preferred Date"),
      address: fd.get("Pickup Address"),
      notes: fd.get("Additional Notes") || "",
    };

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.success) {
        setFormState("success");
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  }

  if (formState === "success") {
    return (
      <div className="border border-green-700/30 bg-green-50 rounded-sm p-10 text-center hero-enter">
        <h2 className="font-serif italic text-3xl md:text-4xl text-charcoal mb-4">
          Request sent ✓
        </h2>
        <p className="text-stone leading-relaxed max-w-md mx-auto text-[1.05rem]">
          Thank you! Your booking request has been sent and a confirmation
          email is on its way. We&apos;ll call you shortly to confirm your
          slot. If you need anything urgent, call us directly at{" "}
          <a href="tel:08618345804" className="text-amber font-semibold">
            086183 45804
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* honeypot */}
      <input type="checkbox" name="botcheck" className="hidden" />

      <Reveal>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          <div>
            <label htmlFor="name" className="form-label">Your name *</label>
            <input
              id="name"
              name="Customer Name"
              type="text"
              required
              placeholder="e.g. Rahul Sharma"
              className="form-field"
            />
          </div>
          <div>
            <label htmlFor="phone" className="form-label">Phone number *</label>
            <input
              id="phone"
              name="Phone Number"
              type="tel"
              required
              placeholder="e.g. 9876543210"
              className="form-field"
            />
          </div>
          <div>
            <label htmlFor="email" className="form-label">Email address *</label>
            <input
              id="email"
              name="Email Address"
              type="email"
              required
              placeholder="e.g. rahul@email.com"
              className="form-field"
            />
          </div>
          <div>
            <label htmlFor="vehicle" className="form-label">Vehicle (make / model / year) *</label>
            <input
              id="vehicle"
              name="Vehicle Make Model Year"
              type="text"
              required
              placeholder="e.g. Maruti Swift 2021"
              className="form-field"
            />
          </div>
          <div>
            <label htmlFor="service" className="form-label">Service requested *</label>
            <select
              id="service"
              name="Service Requested"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              required
              className="form-field bg-transparent cursor-pointer"
            >
              {services.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="date" className="form-label">Preferred date *</label>
            <input
              id="date"
              name="Preferred Date"
              type="date"
              required
              min={todayStr}
              className="form-field cursor-pointer"
            />
          </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="address" className="form-label !mb-0">
              Pickup address * <span className="normal-case font-normal text-stone">(where should we come?)</span>
            </label>
            <span className="text-[0.7rem] text-stone">{SERVICE_AREAS.length} Bengaluru Service Areas Covered</span>
          </div>
          <input
            id="address"
            name="Pickup Address"
            type="text"
            required
            list="bengaluru-service-areas"
            value={addressValue}
            onChange={(e) => setAddressValue(e.target.value)}
            placeholder="Full address (e.g. Nagarbhavi, Vijayanagar, Rajajinagar...)"
            className="form-field"
          />
          <datalist id="bengaluru-service-areas">
            {SERVICE_AREAS.map((area) => (
              <option key={area.id} value={area.fullAddress}>
                {area.name}
              </option>
            ))}
          </datalist>
          <p className="text-[0.75rem] text-stone mt-2">
            Tip: You can select one of our designated service areas or enter your custom doorstep address in West &amp; North-West Bengaluru.
          </p>
        </div>
      </Reveal>

      <Reveal delay={180}>
        <div>
          <label htmlFor="notes" className="form-label">
            Additional notes <span className="normal-case font-normal text-stone">(optional)</span>
          </label>
          <textarea
            id="notes"
            name="Additional Notes"
            rows={3}
            placeholder="Any symptoms you've noticed? Chewed wires, rat droppings, specific area of concern..."
            className="form-field resize-y min-h-[80px]"
          />
        </div>
      </Reveal>

      {formState === "error" && (
        <div className="border border-red-300 bg-red-50 rounded-sm p-5 text-[0.9rem] text-red-800 hero-enter">
          Something went wrong — please try again. If it keeps failing, just call
          us at{" "}
          <a href="tel:08618345804" className="font-semibold underline">
            086183 45804
          </a>{" "}
          and we&apos;ll book it manually.
        </div>
      )}

      <Reveal delay={250}>
        <button
          type="submit"
          disabled={formState === "sending"}
          className="btn btn-primary disabled:opacity-60 disabled:cursor-wait"
        >
          {formState === "sending" ? (
            <>
              <span className="spinner !border-charcoal !border-t-transparent" />
              Sending...
            </>
          ) : (
            "Submit booking request →"
          )}
        </button>
      </Reveal>
    </form>
  );
}

export default function BookPage() {
  return (
    <div className="page-top">
      <section className="px-5 md:px-8 pt-20 pb-14 md:pt-32 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <p className="micro-label hero-enter">book a service</p>
          <h1 className="font-serif italic text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight hero-enter hero-enter-delay-1">
            Let&apos;s get your car protected
          </h1>
          <p className="text-stone mt-6 max-w-lg text-[1.05rem] font-light hero-enter hero-enter-delay-2">
            Fill this out and we&apos;ll call you to confirm the slot. The date
            you pick is a preference, not a lock — we&apos;ll work out the exact
            timing on the call.
          </p>
        </div>
      </section>

      <section className="px-5 md:px-8 pb-20 md:pb-32">
        <div className="max-w-3xl mx-auto">
          <Suspense fallback={<div className="text-stone">Loading form...</div>}>
            <BookingForm />
          </Suspense>
        </div>
      </section>

      {/* fallback contact */}
      <section className="border-t border-stone-light/40 px-5 md:px-8 py-12">
        <div className="max-w-3xl mx-auto text-center text-[0.9rem] text-stone font-light">
          Prefer to just call?{" "}
          <a href="tel:08618345804" className="text-amber font-semibold hover:underline underline-offset-4">
            086183 45804
          </a>{" "}
          — open 9 AM – 9 PM, 7 days a week, or chat on{" "}
          <a
            href="https://wa.me/918618345804"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber font-semibold hover:underline underline-offset-4"
          >
            WhatsApp
          </a>
          .
        </div>
      </section>
    </div>
  );
}
