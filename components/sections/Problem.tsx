import AnimatedSection from "@/components/AnimatedSection";

const PROBLEMS = [
  { icon: "😞", title: "التعلم وحدك أصعب مما تتوقع", desc: "تجد نفسك تدور في حلقات، تشاهد كورسات بلا نهاية، لكن بلا تطبيق حقيقي أو تغذية راجعة تُغيّر مسارك." },
  { icon: "🌐", title: "المحتوى باللغة الأجنبية لا يكفي", desc: "معظم الموارد إنجليزية وغير مُصمَّمة لسوق العمل العربي وتحدياته الفريدة — من التسعير إلى التعامل مع العملاء." },
  { icon: "🚪", title: "الوصول إلى الشركات مغلق", desc: "الشركات تبحث عن مهنيين موثوقين ولا تجدهم، والمهنيون يبحثون عن فرص حقيقية ولا يصلون إليها — ثغرة كبيرة." },
];

export default function Problem() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="overline mb-4">المشكلة الحقيقية</p>
          <h2 className="text-4xl sm:text-5xl font-black text-ink-950 mb-4">لماذا يتعثر كثير من المهنيين العرب؟</h2>
          <p className="text-ink-500 max-w-lg mx-auto">ليست المشكلة في المهارات دائمًا — بل في البيئة والمجتمع والتوجيه الصحيح.</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {PROBLEMS.map((p, i) => (
            <AnimatedSection key={p.title} delay={i * 100}>
              <div className="rounded-2xl p-8 border border-ink-100 h-full" style={{ background: "var(--bg-subtle)" }}>
                <div className="text-4xl mb-4">{p.icon}</div>
                <h3 className="text-lg font-bold text-ink-950 mb-3">{p.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center">
          <p className="text-ink-700 font-bold text-lg">SoloPro صُمِّم ليحل هذه المشاكل الثلاث في مكان واحد</p>
          <p className="text-ink-500 text-sm mt-2">مجتمع + تدريب + فرص حقيقية = نتائج قابلة للقياس</p>
        </AnimatedSection>
      </div>
    </section>
  );
}
