"use client";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";

const PROGRAMS = [
  {
    id: "foundation",
    name: "التأسيس",
    price: 57,
    duration: "3 شهور",
    perMonth: "~$19/شهر",
    tagline: "لتبدأ وتؤسّس مسارك المهني الرقمي بشكل صحيح",
    highlight: false,
    badge: null,
    cta: "ابدأ الآن",
    features: [
      "المحتوى الكامل المسجّل (عمل حر + عمل عن بُعد + علامة شخصية)",
      "دخول للمجتمع طوال مدة البرنامج",
      "جلسات لايف جماعية",
      "التحديات والموارد الحصرية",
      "بروفيل داخل المنصة للشركات الشريكة بعد إنهاء البرنامج",
    ],
  },
  {
    id: "pro",
    name: "الاحتراف",
    price: 97,
    duration: "6 شهور",
    perMonth: "~$16/شهر",
    tagline: "وقت كافٍ لتطبّق وتتطوّر فعليًا، لا أن تتعلّم فقط",
    highlight: true,
    badge: "الأكثر قيمة ⭐",
    cta: "انضم الآن",
    features: [
      "كل ما في برنامج التأسيس",
      "مراجعة شغل دورية",
      "جلسات أسئلة وأجوبة جماعية منتظمة",
      "محتوى متقدّم",
      "أولوية أعلى في فرص الشركات الشريكة",
    ],
  },
  {
    id: "full",
    name: "الشامل",
    price: 157,
    duration: "12 شهرًا",
    perMonth: "~$13/شهر",
    tagline: "مرافقة شخصية كاملة للوصول إلى مستوى احترافي خلال سنة",
    highlight: false,
    badge: null,
    cta: "انضم الآن",
    features: [
      "كل ما في برنامج الاحتراف",
      "متابعة شخصية لصيقة",
      "مراجعة شغلك بشكل فردي",
      "دعم مباشر على حالتك",
      "جلسات فردية (1-على-1) دورية",
      "أعلى أولوية في فرص الشركات",
    ],
  },
];

function CheckIcon({ highlight }: { highlight: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="flex-shrink-0 mt-0.5">
      <circle cx="9" cy="9" r="9" fill={highlight ? "rgba(255,255,255,0.2)" : "var(--brand-light)"} />
      <path d="M5 9l3 3 5-5" stroke={highlight ? "#fff" : "var(--brand)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <p className="overline mb-3">الأسعار</p>
          <h2 className="text-4xl sm:text-5xl font-black text-ink-950 mb-4">اختر برنامجك التدريبي</h2>
          <p className="text-ink-500 max-w-xl mx-auto">ادفع مرة واحدة • وصول كامل طوال مدة البرنامج • بدون اشتراك شهري</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-8">
          {PROGRAMS.map((p, i) => (
            <AnimatedSection key={p.id} delay={i * 100} className="flex">
              <div
                className={`relative flex flex-col w-full rounded-2xl p-7 transition-all duration-200 ${p.highlight ? "shadow-2xl scale-[1.03]" : "border border-ink-100 shadow-sm"}`}
                style={p.highlight ? { background: "var(--brand)", color: "#fff" } : { background: "#fff" }}
              >
                {/* Badge */}
                {p.badge && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-black" style={{ background: "var(--accent)", color: "#fff" }}>
                    {p.badge}
                  </div>
                )}

                {/* Duration badge */}
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4 self-start ${p.highlight ? "bg-white/20 text-white" : "text-ink-600"}`} style={!p.highlight ? { background: "var(--bg-subtle)" } : {}}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  {p.duration}
                </div>

                <h3 className={`text-2xl font-black mb-1 ${p.highlight ? "text-white" : "text-ink-950"}`}>{p.name}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${p.highlight ? "text-white/80" : "text-ink-500"}`}>{p.tagline}</p>

                {/* Price */}
                <div className="mb-1">
                  <span className={`text-4xl font-black ${p.highlight ? "text-white" : "text-ink-950"}`}>${p.price}</span>
                  <span className={`text-sm font-medium mr-2 ${p.highlight ? "text-white/70" : "text-ink-400"}`}>— دفعة واحدة</span>
                </div>
                <p className={`text-xs mb-6 ${p.highlight ? "text-white/60" : "text-ink-400"}`}>ما يعادل {p.perMonth}</p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckIcon highlight={p.highlight} />
                      <span className={`text-sm leading-relaxed ${p.highlight ? "text-white/90" : "text-ink-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="#"
                  className="block text-center px-5 py-3 rounded-xl font-bold text-sm transition-all duration-200"
                  style={p.highlight
                    ? { background: "#fff", color: "var(--brand)" }
                    : { background: "var(--brand)", color: "#fff", boxShadow: "var(--shadow-brand)" }
                  }
                >
                  {p.cta}
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Reassurance */}
        <AnimatedSection className="text-center">
          <div className="inline-flex items-center gap-2 text-sm text-ink-500">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M7.5 1.5L13 4v4C13 10.8 10.6 13 7.5 13.5 4.4 13 2 10.8 2 8V4L7.5 1.5z" stroke="var(--brand)" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M5 7.5l2 2 3-3" stroke="var(--brand)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            ادفع مرة واحدة • لا تجديد تلقائي • وصول كامل طوال المدة
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
