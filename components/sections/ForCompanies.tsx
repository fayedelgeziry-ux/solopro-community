import AnimatedSection from "@/components/AnimatedSection";
import { COMPANY_BENEFITS } from "@/lib/constants";
import Link from "next/link";

export default function ForCompanies() {
  return (
    <section id="for-companies" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <p className="overline mb-3">للشركات</p>
            <h2 className="text-4xl sm:text-5xl font-black text-ink-950 mb-4">
              استعن بمهنيين عرب محترفين — بلا مخاطر
            </h2>
            <p className="text-ink-500 leading-relaxed mb-3">
              نختبر كل مهني ونؤهله وفق معايير صارمة قبل أن يصل إليك. أنت لا تختار من سوق عشوائي — بل تختار من قائمة مُعتمدة.
            </p>
            <p className="text-ink-500 leading-relaxed mb-8">
              ليسوا مستقلين فحسب — بل موظفون عن بُعد مدرَّبون على أعلى مستوى، يفهمون طبيعة العمل عن بُعد ويتقنون كل الأدوات التي تجعل التعاون معهم سلسًا واحترافيًا.
            </p>

            <div className="space-y-5 mb-10">
              {COMPANY_BENEFITS.map((b) => (
                <div key={b.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: "var(--brand-light)" }}>
                    {b.icon}
                  </div>
                  <div>
                    <p className="font-bold text-ink-950 text-sm">{b.title}</p>
                    <p className="text-ink-500 text-sm">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/for-companies" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white transition-all" style={{ background: "var(--brand)", boxShadow: "var(--shadow-brand)" }}>
              تواصل مع فريقنا
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={150}>
            <div className="rounded-3xl p-8 border border-ink-100" style={{ background: "var(--bg-subtle)" }}>
              <div className="text-center mb-8">
                <div className="text-5xl mb-3">🤝</div>
                <h3 className="text-xl font-black text-ink-950 mb-2">كيف يعمل للشركات؟</h3>
                <p className="text-ink-500 text-sm">3 خطوات بسيطة للبدء</p>
              </div>
              {[
                { n: "01", t: "أخبرنا باحتياجك", d: "أرسل لنا تفاصيل المشروع أو الدور الذي تبحث عنه" },
                { n: "02", t: "نرشّح لك الأنسب", d: "نختار من قائمتنا المعتمدة من يناسب احتياجك تحديدًا" },
                { n: "03", t: "ابدأ العمل", d: "تواصل مباشرة مع المهني وابدأ خلال أيام" },
              ].map((s) => (
                <div key={s.n} className="flex items-start gap-4 mb-6 last:mb-0">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0" style={{ background: "var(--brand)" }}>{s.n}</div>
                  <div>
                    <p className="font-bold text-ink-950 text-sm">{s.t}</p>
                    <p className="text-ink-400 text-xs mt-0.5">{s.d}</p>
                  </div>
                </div>
              ))}
              <div className="mt-6 rounded-2xl p-4 text-center text-white" style={{ background: "linear-gradient(135deg, var(--brand), var(--brand-hover))" }}>
                <div className="text-3xl font-black mb-1">87%</div>
                <div className="text-sm font-medium">من الشركات تعيد التعاون مع مهنيي SoloPro</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
