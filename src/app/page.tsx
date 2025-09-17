import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <header className="w-full py-12 text-center bg-gradient-to-r from-orange-600 to-white-600 text-black-500 shadow-md">
        <h1 className="text-5xl font-extrabold">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-700 to-green-500">
            Creative Minds
          </span>
        </h1>
        <p className="mt-4 text-lg">
          Building Innovative Web Experiences with Next.js 15 + TailwindCSS
        </p>
      </header>

      {/* Intro Section */}
      <section className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-16 gap-12 flex-1 bg-gray-50">
        {/* Left Content */}
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-600 to-blue-400">
              Modern
            </span>{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-500 to-pink-500">
              Web Solutions
            </span>
          </h2>

          <p className="text-lg leading-relaxed text-black-600">
            Welcome to <strong>Creative Minds</strong>, a platform where design meets
            innovation. Our mission is to craft simple, modern, and powerful
            websites using Next.js and TailwindCSS.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <Link
              href="/about"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-yellow-600 to-green-400 text-black font-medium hover:opacity-90 transition"
            >
              About
            </Link>
            <a
              href="#contact"
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-orange-700 to-gray-500 text-black font-medium hover:opacity-90 transition"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <img
            src="/ma.jpg"
            alt="Creative Minds Website"
            className="rounded-2xl shadow-2xl max-w-md w-full"
          />
        </div>
      </section>

      {/* Contact Us Section */}
      <section
        id="contact"
        className="bg-blue-100 py-16 px-6 border-t border-green-700"
      >
        <div className="container mx-auto max-w-2xl text-center space-y-6">
          <h2 className="text-3xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-700 to-emerald-700">
              Get in Touch
            </span>
          </h2>
          <p className="text-lg text-brown-700">
            Have questions, feedback, or a project idea? Fill out the form below
            and our team will get back to you shortly.
          </p>

          {/* Contact Form */}
          <form className="flex flex-col gap-4 text-left">
            <input
              type="text"
              placeholder="Your Name"
              className="yellow-600"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            ></textarea>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-800 to-blue-500 font-medium rounded-lg hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 bg-skin- text-center text-sm text-white-700 mt-auto border-t border-green-500">
        © 2025 Creative Minds. All rights reserved.
      </footer>
    </main>
  );
}
