"use client";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import { COMPANY_BENEFITS } from "@/lib/constants";

const HOW_IT_WORKS = [
  { step: "01", title: "أخبرنا باحتياجك", desc: "أرسل لنا تفاصيل المشروع أو الدور الذي تبحث عنه — نوع العمل، المهارات المطلوبة، والميزانية التقريبية." },
  { step: "02", title: "نرشّح لك الأنسب", desc: "خلال 24 ساعة نختار من قائمتنا المعتمدة من يناسب احتياجك تحديدًا، ونقدمهم لك مع ملفاتهم الكاملة." },
  { step: "03", title: "ابدأ العمل", desc: "تواصل مباشرة مع المهني المُرشَّح وابدأ التعاون خلال أيام. نبقى معك طوال الطريق." },
];

export default function ForCompaniesPage() {
  return (
    <>
      <section className="pt-32 pb-24" style={{ background: "linear-gradient(135deg, var(--bg-subtle) 0%, #fff 60%, #ECFAE5 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="overline mb-4">للشركات</p>
            <h1 className="text-4xl sm:text-5xl font-black text-ink-950 leading-tight mb-6">
              وصول مباشر إلى <span className="gradient-text">أفضل المهنيين الرقميين العرب</span>
            </h1>
            <p className="text-ink-600 text-lg leading-relaxed max-w-2xl mx-auto">مهنيون مُعتمدون، مدرَّبون على أعلى المعايير — جاهزون للعمل معك عن بُعد أو كمستقلين.</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="overline mb-3">كيف يعمل</p>
            <h2 className="text-3xl sm:text-4xl font-black text-ink-950">3 خطوات فقط</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((s, i) => (
              <AnimatedSection key={s.step} delay={i * 100}>
                <div className="text-center p-8 rounded-2xl border border-ink-100 h-full" style={{ background: "var(--bg-subtle)" }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-black text-white mx-auto mb-4" style={{ background: "var(--brand)" }}>{s.step}</div>
                  <h3 className="font-black text-ink-950 mb-2">{s.title}</h3>
                  <p className="text-ink-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--bg-subtle)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="overline mb-3">لماذا SoloPro</p>
            <h2 className="text-3xl sm:text-4xl font-black text-ink-950 mb-4">ليسوا مجرد مستقلين</h2>
            <p className="text-ink-500 max-w-xl mx-auto">ليسوا مستقلين فحسب — بل موظفون عن بُعد مدرَّبون على أعلى مستوى، يفهمون طبيعة العمل عن بُعد ويتقنون كل الأدوات التي تجعل التعاون معهم سلسًا واحترافيًا.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {COMPANY_BENEFITS.map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 80}>
                <div className="bg-white rounded-2xl p-6 border border-ink-100 flex items-start gap-4 card-hover">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: "var(--brand-light)" }}>{b.icon}</div>
                  <div>
                    <h3 className="font-bold text-ink-950 mb-1">{b.title}</h3>
                    <p className="text-ink-500 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-ink-950 rounded-3xl p-10 text-white text-center">
              <h2 className="text-3xl font-black mb-4">ابدأ اليوم</h2>
              <p className="text-ink-400 mb-8">أخبرنا باحتياجك ونتواصل معك خلال 24 ساعة عمل.</p>
              <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="اسم الشركة" className="px-5 py-3.5 rounded-xl bg-ink-900 border border-ink-700 text-white placeholder-ink-500 focus:outline-none focus:ring-2 text-right" dir="rtl" />
                <input type="email" placeholder="البريد الإلكتروني" className="px-5 py-3.5 rounded-xl bg-ink-900 border border-ink-700 text-white placeholder-ink-500 focus:outline-none focus:ring-2 text-right" dir="rtl" />
                <textarea placeholder="ما الذي تبحث عنه؟" rows={4} className="px-5 py-3.5 rounded-xl bg-ink-900 border border-ink-700 text-white placeholder-ink-500 focus:outline-none focus:ring-2 text-right resize-none" dir="rtl" />
                <button type="submit" className="px-8 py-4 rounded-xl font-black text-white transition-all" style={{ background: "var(--brand)", boxShadow: "var(--shadow-brand)" }}>تواصل معنا الآن</button>
              </form>
              <p className="text-ink-500 text-sm mt-4">سيتواصل فريقنا معك خلال 24 ساعة عمل.</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-12 bg-white text-center border-t border-ink-100">
        <Link href="/" className="text-ink-400 hover:text-green-600 text-sm transition-colors">← العودة إلى الصفحة الرئيسية</Link>
      </section>
    </>
  );
}
