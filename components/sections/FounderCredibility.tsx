import AnimatedSection from "@/components/AnimatedSection";

export default function FounderCredibility() {
  return (
    <section className="py-24 bg-ink-950 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <div className="flex justify-center mb-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/solopro-mark-ondark.png"
              alt="شعار SoloPro"
              width={56}
              height={56}
              className="rounded-xl"
            />
          </div>

          <p className="overline mb-4" style={{ color: "var(--brand)" }}>لماذا SoloPro مختلف</p>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">مبني على خبرة حقيقية في المسارَين</h2>
          <p className="text-ink-400 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            SoloPro بُني من خبرة عملية مزدوجة: <span className="text-amber-400 font-bold">Top Rated</span> على Upwork، والعمل عن بُعد مع شركات حول العالم — لذلك يمكنك تعلّم كلا المسارَين بثقة حقيقية.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {[
              { value: "6+", label: "سنوات خبرة" },
              { value: "$500k+", label: "مكتسب على المنصات" },
              { value: "95%", label: "نجاح المشاريع" },
              { value: "10+", label: "شركات دولية" },
            ].map((s) => (
              <div key={s.label} className="bg-ink-900 rounded-2xl p-5">
                <div className="text-2xl font-black text-amber-400 mb-1">{s.value}</div>
                <div className="text-ink-400 text-xs">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-400 text-sm font-bold">
              ⭐ Top Rated — Upwork Freelancer
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold" style={{ background: "rgba(21,169,0,0.12)", color: "var(--brand)" }}>
              🌐 Remote Work — شركات دولية
            </span>
          </div>

          <blockquote className="text-xl italic text-ink-300 leading-relaxed mb-6 max-w-2xl mx-auto">
            &ldquo;SoloPro بُني لأن كلا المسارَين ممكن — العمل الحر والوظيفة عن بُعد. خبرتنا في الاثنين هي ما يجعل إرشادنا حقيقيًا.&rdquo;
          </blockquote>

          <p className="text-ink-600 text-sm">الخبرة تتحدث عن نفسها — تفاصيل الفريق متاحة للأعضاء.</p>
        </AnimatedSection>
      </div>
    </section>
  );
}
