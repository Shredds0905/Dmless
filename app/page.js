export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-cyan-100 via-white to-cyan-200">

      {/* HERO */}
      <section className="text-center py-28 px-6">
        <h1 className="text-6xl font-bold mb-6 text-gray-900">
          DMless Hiring Platform
        </h1>

        <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-10">
          Create smart hiring links with knockout questions and instantly shortlist
          qualified candidates automatically.
        </p>

        <a
          href="/signup"
          className="bg-black text-white px-10 py-4 rounded-2xl shadow-lg text-lg hover:scale-105 transition"
        >
          Get Started
        </a>
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-10 px-10 pb-24 max-w-6xl mx-auto">

        <div className="p-8 rounded-2xl shadow-lg bg-white">
          <h3 className="text-xl font-semibold mb-3 text-gray-900">
            Automated Screening
          </h3>
          <p className="text-gray-700">
            Instantly filter candidates using knockout MCQ logic.
          </p>
        </div>

        <div className="p-8 rounded-2xl shadow-lg bg-white">
          <h3 className="text-xl font-semibold mb-3 text-gray-900">
            Shareable Links
          </h3>
          <p className="text-gray-700">
            Post one link anywhere and start receiving applicants.
          </p>
        </div>

        <div className="p-8 rounded-2xl shadow-lg bg-white">
          <h3 className="text-xl font-semibold mb-3 text-gray-900">
            Real-time Analytics
          </h3>
          <p className="text-gray-700">
            Track shortlisted and rejected candidates instantly.
          </p>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-gray-600">
        Built for modern recruiters • DMless
      </footer>

    </main>
  );
}