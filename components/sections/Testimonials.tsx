import AnimatedSection from "@/components/AnimatedSection";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="py-24" style={{ background: "var(--bg-subtle)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="overline mb-3">قصص النجاح</p>
          <h2 className="text-4xl sm:text-5xl font-black text-ink-950 mb-4">أعضاؤنا يتحدثون بأعمالهم</h2>
          <p className="text-ink-500 max-w-lg mx-auto text-sm">قصص موثقة من الأعضاء — ستُنشر هنا فور جمعها.</p>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div className="bg-white rounded-2xl p-8 border border-dashed border-ink-200 h-full flex flex-col items-center justify-center text-center min-h-[220px]">
                <div className="w-12 h-12 rounded-full bg-ink-100 flex items-center justify-center text-2xl mb-4">⏳</div>
                <p className="font-bold text-ink-950 mb-2">{t.title}</p>
                <p className="text-ink-400 text-sm leading-relaxed">{t.body}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
