import "./globals.css";

export const metadata = {
  title: "FitPulse",
  description: "Fitness, BMI & Health Tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#020617] text-white">

        {/* ================= HEADER ================= */}
        <header className="sticky top-0 z-50 bg-[#020617]/80 backdrop-blur border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold flex items-center gap-2">
              💗 <span className="text-[#7C3AED]">FitPulse</span>
            </h1>

            <nav className="space-x-6 text-sm text-gray-300">
              <a href="/" className="hover:text-[#7C3AED] transition">Home</a>
              <a href="/bmi" className="hover:text-[#7C3AED] transition">BMI Calculator</a>
              <a href="/fitnotes" className="hover:text-[#7C3AED] transition">Fitness Notes</a>
              <a href="/ai" className="hover:text-[#7C3AED] transition">AI Coach</a>
            </nav>
          </div>
        </header>

        {/* ================= PAGE CONTENT ================= */}
        <main>{children}</main>

        {/* ================= FOOTER ================= */}
        <footer className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} FitPulse. All rights reserved.
        </footer>

      </body>
    </html>
  );
}

