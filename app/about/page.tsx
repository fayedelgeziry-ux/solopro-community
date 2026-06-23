import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

const VALUES = [
  { icon: "🔍", title: "شفافية", desc: "لا وعود فارغة ولا نتائج مضخمة. نقول ما يمكنك توقعه بصدق، ونقف خلف كل كلمة." },
  { icon: "💎", title: "جودة لا كمية", desc: "نفضّل 100 مهني متميز على 10,000 مهني عشوائي. المجتمع مكان للمحترفين الجادين." },
  { icon: "🤝", title: "المهني أولًا", desc: "كل قرار نتخذه يبدأ بالسؤال: هل هذا يخدم المهني حقًا؟ مصلحة العضو دائمًا في الأولوية." },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-24" style={{ background: "linear-gradient(135deg, var(--bg-subtle) 0%, #fff 60%, #ECFAE5 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="overline mb-4">قصتنا</p>
            <h1 className="text-4xl sm:text-5xl font-black text-ink-950 leading-tight mb-6">
              نؤمن أن كل مهني رقمي عربي <br />
              <span className="gradient-text">يستحق مجتمعًا يدعمه</span>
            </h1>
            <p className="text-ink-600 text-lg leading-relaxed max-w-2xl mx-auto">
              SoloPro لم يُبنَ في غرفة اجتماعات — بُني من خبرة حقيقية في العمل الحر والعمل عن بُعد مع شركات عالمية.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <AnimatedSection className="lg:col-span-2 flex justify-center">
              <div className="bg-ink-950 rounded-3xl p-8 text-white text-center w-full max-w-xs">
                <svg width="64" height="64" viewBox="0 0 80 80" fill="none" className="mx-auto mb-4">
                  <path d="M40 8L68 20V44C68 58.4 55.6 70.8 40 74C24.4 70.8 12 58.4 12 44V20L40 8Z" fill="#181817" stroke="#15A900" strokeWidth="2" />
                  <path d="M40 18L58 27V44C58 54.4 50 63.6 40 66C30 63.6 22 54.4 22 44V27L40 18Z" fill="#15A900" opacity="0.2" />
                  <path d="M40 26l3.09 6.26L50 33.27l-5 4.87 1.18 6.88L40 41.77l-6.18 3.25L35 38.14 30 33.27l6.91-1.01L40 26z" fill="#F59E0B" />
                </svg>
                <div className="text-amber-400 font-black text-lg mb-0.5">خبرة مزدوجة</div>
                <div className="text-ink-400 text-sm mb-1">عمل حر + وظيفة عن بُعد</div>
                <div className="text-green-400 font-bold text-sm mb-4">🌐 شركات دولية حول العالم</div>
                <div className="border-t border-ink-800 pt-4 space-y-3">
                  <div><div className="text-2xl font-black">6+</div><div className="text-ink-500 text-xs">سنوات خبرة</div></div>
                  <div><div className="text-2xl font-black">$500k+</div><div className="text-ink-500 text-xs">مكتسب</div></div>
                  <div><div className="text-2xl font-black text-green-400">95%</div><div className="text-ink-500 text-xs">نجاح المشاريع</div></div>
                  <div><div className="text-2xl font-black">10+</div><div className="text-ink-500 text-xs">شركات دولية</div></div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={150} className="lg:col-span-3">
              <h2 className="text-2xl sm:text-3xl font-black text-ink-950 mb-6">لماذا وُجِد SoloPro؟</h2>
              <div className="space-y-4 text-ink-600 leading-relaxed">
                <p>كثير من المهنيين الرقميين العرب يبدأون رحلتهم بنفس الطريقة — حماس كبير، وكورسات إنجليزية، ومجموعات عشوائية — لكن هناك دائمًا ثغرة.</p>
                <p>الثغرة لم تكن في المعلومات — كانت في <strong className="text-ink-950">المجتمع</strong>. لم يكن هناك مكان يجمع مهنيين عرب جادين، يفهمون تحدياتك، ويتحدثون لغتك — بكل معانيها.</p>
                <p>SoloPro بُني من خبرة عملية مزدوجة: <strong className="text-ink-950">Top Rated على Upwork</strong>، والعمل عن بُعد مع شركات حول العالم. هذه الخبرة في المسارَين هي ما تجعل إرشادنا مختلفًا — نتحدث من واقع حقيقي، لا من نظريات.</p>
                <p>SoloPro هو ذلك المكان: حيث تتعلم مع أناس يفهمونك، وتتطور مع من هم في نفس المسار، وتحصل على فرص حقيقية — سواء اخترت العمل الحر أو الوظيفة عن بُعد مع شركة دولية.</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background: "var(--bg-subtle)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <p className="overline mb-3">القيم</p>
            <h2 className="text-3xl sm:text-4xl font-black text-ink-950 mb-4">ما الذي يحكم كل قرار نتخذه؟</h2>
            <p className="text-ink-500 max-w-xl mx-auto">ليست شعارات على جدار — هي الأساس الذي نبني عليه كل ميزة، كل جلسة، كل قرار.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 100}>
                <div className="bg-white rounded-2xl p-8 border border-ink-100 card-hover text-center h-full">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5" style={{ background: "var(--brand-light)" }}>{v.icon}</div>
                  <h3 className="text-xl font-black text-ink-950 mb-3">{v.title}</h3>
                  <p className="text-ink-500 leading-relaxed text-sm">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-ink-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <p className="overline mb-4" style={{ color: "var(--brand)" }}>رؤية 2025</p>
            <h2 className="text-3xl sm:text-4xl font-black mb-6">أين نريد أن يكون SoloPro؟</h2>
            <p className="text-ink-400 text-lg leading-relaxed max-w-2xl mx-auto mb-10">نطمح أن يكون SoloPro المرجع الأول لكل مهني رقمي عربي — وأن يكون المنصة التي تربط أفضل المواهب العربية بأفضل الشركات حول العالم.</p>
            <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
              {[
                { value: "10,000", label: "عضو نشط بحلول 2025" },
                { value: "100+", label: "شركة شريكة" },
                { value: "50+", label: "دولة عربية وعالمية" },
              ].map((s) => (
                <div key={s.label} className="bg-ink-900 rounded-2xl p-5">
                  <div className="text-2xl font-black text-amber-400 mb-1">{s.value}</div>
                  <div className="text-ink-500 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-white text-center">
        <AnimatedSection>
          <p className="text-ink-500 mb-6">مستعد للانضمام؟</p>
          <Link href="/#pricing" className="inline-block px-10 py-4 rounded-xl text-white font-black text-lg transition-all" style={{ background: "var(--brand)", boxShadow: "var(--shadow-brand)" }}>اختر برنامجك الآن</Link>
        </AnimatedSection>
        <div className="mt-6"><Link href="/" className="text-ink-400 hover:text-green-600 text-sm transition-colors">← العودة إلى الصفحة الرئيسية</Link></div>
      </section>
    </>
  );
}
