"use client";
import { useState, type FormEvent } from "react";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    console.log("Signup email:", email);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-24 text-white" style={{ background: "linear-gradient(135deg, var(--brand-dark) 0%, var(--brand) 60%, var(--brand-hover) 100%)" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-5xl font-black mb-4 leading-tight">جاهز لتبدأ رحلتك المهنية؟</h2>
        <p className="text-green-100 text-lg mb-10">انضم إلى مجتمع المهنيين الرقميين العرب الذين يبنون مسيرتهم بشكل صحيح.</p>

        {submitted ? (
          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/20">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-2xl font-black mb-2">أهلًا بك في SoloPro!</h3>
            <p className="text-green-100">سنتواصل معك قريبًا على بريدك الإلكتروني.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-8">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="بريدك الإلكتروني" required className="flex-1 px-5 py-3.5 rounded-xl bg-white/15 border border-white/25 text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-white/40 backdrop-blur text-right" dir="rtl" />
            <button type="submit" className="px-8 py-3.5 rounded-xl bg-white font-black transition-all whitespace-nowrap" style={{ color: "var(--brand)" }}>انضم الآن</button>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-green-100">
          <span className="flex items-center gap-1"><span>✌️</span> إلغاء في أي وقت</span>
          <span className="opacity-50">•</span>
          <span className="flex items-center gap-1"><span>🔒</span> بدون تجديد تلقائي</span>
        </div>
      </div>
    </section>
  );
}
