"use client";

export default function HomePage() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full py-32 overflow-hidden bg-black text-white">

        {/* Background glow */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-[#7C3AED]/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#7C3AED]/10 blur-[100px] rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] text-sm">
            Your Health Journey Starts Here
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Know Your Body,
            <br />
            <span className="text-[#7C3AED]">Transform Your Life</span>
          </h1>

          <p className="mt-6 text-gray-400 max-w-xl">
            Calculate your BMI, track daily workouts, and get personalized
            guidance from your AI-powered fitness coach.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/bmi"
              className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-6 py-3 rounded-xl font-semibold transition shadow-lg shadow-purple-900/40"
            >
              Calculate BMI →
            </a>

            <a
              href="/login"
              className="border border-white/20 hover:border-[#7C3AED] hover:text-[#7C3AED] px-6 py-3 rounded-xl transition"
            >
              Login
            </a>

            <a
              href="/signup"
              className="border border-white/10 hover:border-white/30 px-6 py-3 rounded-xl transition"
            >
              Sign Up
            </a>
          </div>
        </div>
      </section>

      {/* ================= FEATURE BOXES ================= */}
      <section className="w-full max-w-7xl mx-auto px-6 pb-28 grid md:grid-cols-3 gap-8 bg-black text-white">

        {/* BMI */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-1 hover:border-[#7C3AED]/40 transition">
          <div className="text-3xl mb-4">📊</div>
          <h3 className="text-lg font-semibold mb-2">
            BMI Calculator
          </h3>
          <p className="text-gray-400 text-sm">
            Simple and accurate BMI calculation with health categories.
          </p>
        </div>

        {/* Fitness Notes */}
        <div className="bg-white/5 border border-[#7C3AED]/40 rounded-2xl p-6 hover:-translate-y-1 transition">
          <div className="text-3xl mb-4">📝</div>
          <h3 className="text-lg font-semibold mb-2">
            Fitness Notes
          </h3>
          <p className="text-gray-400 text-sm">
            Log daily workouts, exercises, and track your consistency.
          </p>
        </div>

        {/* AI Coach */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-1 hover:border-[#7C3AED]/40 transition">
          <div className="text-3xl mb-4">🤖</div>
          <h3 className="text-lg font-semibold mb-2">
            AI Coach
          </h3>
          <p className="text-gray-400 text-sm">
            Smart suggestions, motivation, and health guidance.
          </p>
        </div>

      </section>
    </>
  );
}
