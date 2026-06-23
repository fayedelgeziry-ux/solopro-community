import AnimatedSection from "@/components/AnimatedSection";

const STEPS = [
  {
    step: "01",
    hint: "من الحيرة إلى الوضوح",
    title: "الأساس",
    desc: "تكتشف مهارتك الأنسب، وتفهم سوق العمل الرقمي من الصفر، وتبني أساسًا صحيحًا تنطلق منه بثقة.",
  },
  {
    step: "02",
    hint: "من العزلة إلى المجتمع",
    title: "الانتماء",
    desc: "تنضمّ إلى مجتمع من المهنيين يشاركونك الطريق، تتعلّم منهم، وتجد الدعم والمساءلة التي تبقيك مستمرًا.",
  },
  {
    step: "03",
    hint: "من مبتدئ إلى محترف",
    title: "التطوير المستمر",
    desc: "تبني حضورك الرقمي وعلامتك الشخصية عبر منصات التواصل الاجتماعي ومنصات العمل المختلفة، وتتعلّم كيف تجذب العملاء إليك من حول العالم — لا أن تنتظرهم على منصة واحدة.",
  },
  {
    step: "04",
    hint: "من التعلّم إلى الدخل",
    title: "النضج والفرص",
    desc: "تصبح جاهزًا لأول فرصة حقيقية — نؤهّلك للوصول إلى الشركات الشريكة وبدء العمل مع عملاء فعليين.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24" style={{ background: "var(--bg-subtle)" }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="overline mb-3">المسار الاحترافي</p>
          <h2 className="text-4xl sm:text-5xl font-black text-ink-950 mb-4">رحلة واضحة من البداية إلى الفرصة</h2>
          <p className="text-ink-500 max-w-lg mx-auto">لست وحدك في هذه الرحلة — لديك خارطة طريق واضحة ومجتمع يدعمك في كل خطوة.</p>
        </AnimatedSection>

        {/* Desktop: 4-column grid with horizontal connector */}
        <div className="hidden md:block relative">
          {/* Connector line — RTL: spans behind the step circles */}
          <div
            className="absolute top-5 right-5 left-5 h-0.5"
            style={{
              background: "linear-gradient(to left, var(--brand) 0%, var(--color-green-200, #A9E682) 50%, var(--brand) 100%)",
              zIndex: 0,
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-8 relative" style={{ zIndex: 1 }}>
            {STEPS.map((s) => (
              <div key={s.step} className="flex flex-col items-center text-center">
                {/* Step circle */}
                <div className="relative mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black text-white border-2 border-white"
                    style={{ background: "var(--brand)", boxShadow: "0 0 0 3px var(--brand-light)" }}
                  >
                    {s.step}
                  </div>
                </div>

                {/* Transformation hint */}
                <p className="text-xs font-bold mb-2" style={{ color: "var(--brand)" }}>
                  {s.hint}
                </p>

                <h3 className="font-bold text-ink-950 mb-2">{s.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: stacked with vertical connector */}
        <div className="md:hidden flex flex-col gap-0">
          {STEPS.map((s, i) => (
            <div key={s.step} className="flex gap-4">
              {/* Left column: circle + vertical line */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black text-white border-2 border-white"
                  style={{ background: "var(--brand)", boxShadow: "0 0 0 3px var(--brand-light)" }}
                >
                  {s.step}
                </div>
                {/* Vertical connector — not after last step */}
                {i < STEPS.length - 1 && (
                  <div
                    className="w-0.5 flex-1 mt-1 mb-1"
                    style={{ background: "linear-gradient(to bottom, var(--brand), var(--color-green-200, #A9E682))", minHeight: "2.5rem" }}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Right column: text */}
              <div className={`pb-8 ${i === STEPS.length - 1 ? "pb-0" : ""}`}>
                <p className="text-xs font-bold mb-0.5" style={{ color: "var(--brand)" }}>{s.hint}</p>
                <h3 className="font-bold text-ink-950 mb-1">{s.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
