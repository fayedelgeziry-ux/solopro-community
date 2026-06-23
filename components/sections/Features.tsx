import AnimatedSection from "@/components/AnimatedSection";
import { FEATURES } from "@/lib/constants";

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="overline mb-3">المميزات</p>
          <h2 className="text-4xl sm:text-5xl font-black text-ink-950 mb-4">كل ما تحتاجه لبناء مسيرتك المهنية</h2>
          <p className="text-ink-500 max-w-lg mx-auto">ليس فقط محتوى — بل بيئة متكاملة للنمو والتواصل والحصول على فرص حقيقية.</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 80}>
              <div className="rounded-2xl p-6 border border-ink-100 card-hover h-full" style={{ background: "var(--bg-subtle)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4" style={{ background: "var(--brand-light)" }}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-ink-950 mb-2">{f.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
