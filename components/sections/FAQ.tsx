"use client";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import { FAQ_ITEMS } from "@/lib/constants";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="overline mb-3">الأسئلة الشائعة</p>
          <h2 className="text-4xl sm:text-5xl font-black text-ink-950 mb-4">أسئلة يسألها الجميع</h2>
        </AnimatedSection>

        <div className="space-y-3">
          {FAQ_ITEMS.map((faq, i) => (
            <AnimatedSection key={i} delay={i * 50}>
              <div className="border border-ink-100 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-right font-bold text-ink-950 hover:bg-ink-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={`flex-shrink-0 mr-4 transition-transform ${open === i ? "rotate-180" : ""}`}>
                    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {open === i && (
                  <div className="px-6 pb-5 text-ink-500 text-sm leading-relaxed border-t border-ink-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
