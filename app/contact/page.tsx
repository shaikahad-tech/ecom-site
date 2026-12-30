import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Atelier",
  description:
    "Reach the LOWKEY client concierge or arrange a private fitting at our Mumbai, New Delhi, and Bengaluru salons.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-[var(--lk-grey-200)] pb-8">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--lk-grey-500)]">
          Client Care
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[var(--lk-black)] sm:text-5xl">
          Contact & Atelier
        </h1>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <div>
            <h2 className="font-serif text-2xl text-[var(--lk-black)]">
              Private Appointments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--lk-grey-700)]">
              Our salons welcome private viewings and tailoring consultations
              by appointment, Tuesday through Sunday.
            </p>
          </div>

          <div className="space-y-5 border-t border-[var(--lk-grey-200)] pt-6 text-sm text-[var(--lk-grey-700)]">
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-black)]">
                Mumbai Flagship
              </h3>
              <p className="mt-1">Kala Ghoda, Fort, Mumbai 400001</p>
            </div>
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-black)]">
                New Delhi Salon
              </h3>
              <p className="mt-1">Mehrauli, New Delhi 110030</p>
            </div>
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-black)]">
                Bengaluru Salon
              </h3>
              <p className="mt-1">Lavelle Road, Bengaluru 560001</p>
            </div>
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lk-black)]">
                Concierge
              </h3>
              <p className="mt-1">concierge@lowkey-atelier.example</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
