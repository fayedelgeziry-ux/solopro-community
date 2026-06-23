import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{ background: "linear-gradient(135deg, var(--bg-subtle) 0%, #fff 60%, #ECFAE5 100%)" }}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2315A900' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content — always visible, no JS required */}
          <div className="order-2 lg:order-1 hero-content">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-6"
              style={{ background: "var(--brand-light)", color: "var(--brand)" }}
            >
              <span>🌿</span>
              <span>مجتمع المهنيين الرقميين العرب</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-ink-950 mb-3">
              <span className="gradient-text">ابنِ مستقبلك المهني الرقمي</span>
            </h1>

            <p className="text-xl font-bold text-ink-700 mb-4">
              كل طرق العمل الرقمي تبدأ من هنا
            </p>

            <p className="text-lg text-ink-600 leading-relaxed mb-8 max-w-xl">
              سواء أردت العمل الحر أو وظيفة عن بُعد — مجتمع يمنحك المهارات والخطة والفرص الحقيقية مع شركات عالمية.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                href="#pricing"
                className="px-8 py-3.5 rounded-xl text-white font-bold text-base transition-all"
                style={{ background: "var(--brand)", boxShadow: "var(--shadow-brand)" }}
              >
                ابدأ رحلتك الآن
              </Link>
              <Link
                href="#how-it-works"
                className="px-8 py-3.5 rounded-xl border-2 font-bold text-base transition-colors bg-white"
                style={{ borderColor: "var(--border)", color: "var(--text-body)" }}
              >
                كيف يعمل؟
              </Link>
            </div>

            <div className="flex items-center gap-2 text-sm text-ink-500">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>
                خبرة حقيقية في المسارَين:{" "}
                <strong className="text-ink-800">Upwork Top Rated</strong> + عمل عن بُعد مع شركات دولية
              </span>
            </div>
          </div>

          {/* Dashboard card */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-white rounded-2xl p-6 border border-ink-100" style={{ boxShadow: "var(--shadow-xl)" }}>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-xs text-ink-400 mb-1">مجتمع SoloPro</div>
                    <div className="font-bold text-ink-950">لوحة الأعضاء</div>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/solopro-mark.png"
                    alt="شعار SoloPro - مجتمع المهنيين الرقميين العرب"
                    width={40}
                    height={40}
                    className="rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="rounded-xl p-3 text-center" style={{ background: "var(--brand-light)" }}>
                    <div className="text-2xl font-black" style={{ color: "var(--brand)" }}>120+</div>
                    <div className="text-xs text-ink-500 mt-1">عضو نشط</div>
                  </div>
                  <div className="bg-amber-50 rounded-xl p-3 text-center">
                    <div className="text-2xl font-black text-amber-600">12</div>
                    <div className="text-xs text-ink-500 mt-1">شركة شريكة</div>
                  </div>
                  <div className="rounded-xl p-3 text-center" style={{ background: "var(--bg-subtle)" }}>
                    <div className="text-2xl font-black text-ink-800">96%</div>
                    <div className="text-xs text-ink-500 mt-1">نسبة النجاح</div>
                  </div>
                </div>

                <div
                  className="rounded-xl p-4 mb-4 text-white"
                  style={{ background: "linear-gradient(135deg, var(--brand) 0%, var(--brand-hover) 100%)" }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-green-200 rounded-full animate-pulse" aria-hidden="true" />
                    <span className="text-xs font-medium opacity-90">الجلسة الحية القادمة</span>
                  </div>
                  <div className="font-bold mb-1">مراجعة ملفات Upwork</div>
                  <div className="text-xs opacity-75">الخميس · 8 مساءً بتوقيت الرياض</div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2 space-x-reverse" aria-label="أعضاء المجتمع">
                    {["أح", "سا", "مح", "فا", "نو"].map((initials, i) => (
                      <div
                        key={initials}
                        className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                        style={{ background: `hsl(${120 + i * 20}, 55%, 42%)` }}
                        aria-hidden="true"
                      >
                        {initials}
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-ink-100 flex items-center justify-center text-xs text-ink-500 font-bold" aria-hidden="true">+</div>
                  </div>
                  <span className="text-xs text-ink-500">120+ ينتظرونك</span>
                </div>
              </div>

              <div
                className="absolute -top-4 -left-4 rounded-xl px-3 py-2 text-xs font-bold text-white"
                style={{ background: "var(--brand)", boxShadow: "var(--shadow-brand)" }}
                aria-hidden="true"
              >
                🏆 Top Rated Community
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
