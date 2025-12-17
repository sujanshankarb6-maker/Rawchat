import Link from "next/link";

export const metadata = {
  title: "Home - RawChat",
  description:
    "RawChat is a global developer community where programmers discuss programming languages, modern tools, frameworks, and emerging technologies.",
};

export default function Home() {
  return (
    <main className="pt-20 bg-black text-white">
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-32 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Welcome to <span className="text-yellow-400">RawChat</span>
          </h1>

          <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            RawChat is a global developer community where programmers discuss
            programming languages, modern tools, frameworks, and the latest
            technologies to learn, grow, and collaborate together.
          </p>

          <div className="flex justify-center gap-6 flex-wrap">
            <Link
              href="/forums"
              className="px-8 py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow-lg hover:bg-yellow-300 transition"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Decorative Blobs */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <h2 className="text-4xl font-bold text-center mb-14">Features</h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-gray-900 p-8 rounded-xl text-center hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">
              Language & Tech Discussions
            </h3>
            <p className="text-gray-400">
              Dedicated spaces for programming languages, tools, frameworks, and
              emerging technologies.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl text-center hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">
              Global Developer Community
            </h3>
            <p className="text-gray-400">
              Connect with developers worldwide to share ideas, solve problems,
              and grow together.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl text-center hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">
              Real-Time Discussions
            </h3>
            <p className="text-gray-400">
              Ask questions and receive instant responses from the developer
              community.
            </p>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="max-w-7xl mx-auto px-4 py-24 bg-gray-900 rounded-2xl my-16">
        <h2 className="text-4xl font-bold text-center mb-14">
          How RawChat Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-gray-800 p-8 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">1. Join the Community</h3>
            <p className="text-gray-400">
              Sign up and become part of a global network of developers and tech
              enthusiasts.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">2. Start Discussions</h3>
            <p className="text-gray-400">
              Ask questions, share knowledge, and discuss programming languages,
              tools, and new technologies.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">3. Learn & Grow</h3>
            <p className="text-gray-400">
              Learn from real-world experiences, get feedback, and improve your
              skills every day.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 py-24 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to explore modern technologies?
        </h2>
        <p className="text-gray-200 mb-8">
          Join RawChat today and become part of a global developer community
          discussing languages, tools, and the future of tech.
        </p>
        <Link
          href="/forums"
          className="px-10 py-4 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-300 transition"
        >
          Explore Forums
        </Link>
      </section>
    </main>
  );
}
