import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* Hero Section */}
      <header className="w-full py-16 text-center bg-gradient-to-r from-indigo-700 to-purple-600 text-white shadow-md">
        <h1 className="text-5xl font-extrabold">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-500">
            AI Innovators
          </span>
        </h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Shaping the future of technology with Artificial Intelligence
        </p>
      </header>

      {/* About Content */}
      <section className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-20 gap-12 flex-1">
        {/* Left Side */}
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-bold">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-400">
              Who
            </span>{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-red-500">
              We Are
            </span>
          </h2>

          <p className="text-lg leading-relaxed text-gray-700">
            <strong>AI Innovators</strong> is a professional platform dedicated
            to building intelligent solutions using cutting-edge AI technologies.
            Our team is passionate about developing scalable and future-ready
            systems that help businesses and individuals thrive in the digital era.
          </p>

          <p className="text-lg leading-relaxed text-gray-700">
            From machine learning models to natural language processing and
            generative AI, we focus on delivering solutions that make a real-world
            impact. We believe in creativity, innovation, and responsibility in
            every project we take on.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          {/* Option 1: Next.js Image (Recommended for optimization) */}
          <Image
            src="/ai.jpg" // 👉 is file ko aap "public/" folder me paste kar den
            alt="AI Innovators Team"
            width={400}
            height={400}
            className="rounded-2xl shadow-2xl object-cover"
          />

          {/* Option 2: Simple <img> Tag (if you want very basic) */}
          {/* 
          <img
            src="/ai-team.jpg"
            alt="AI Innovators Team"
            className="rounded-2xl shadow-2xl max-w-md w-full"
          />
          */}
        </div>
      </section>

      {/* Mission / Vision Section */}
      <section className="bg-gradient-to-r from-indigo-700 to-purple-600 py-16 text-white px-6">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 text-center md:text-left">
          {/* Mission */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="text-base leading-relaxed">
              To create impactful AI-driven solutions that simplify life, empower
              industries, and open new opportunities for innovation worldwide.
            </p>
          </div>

          {/* Vision */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-base leading-relaxed">
              To become a global leader in Artificial Intelligence by combining
              creativity, innovation, and ethical practices for a smarter future.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 bg-gray-100 text-center text-sm text-gray-700 border-t border-gray-200">
        © 2025 AI Innovators. All rights reserved.
      </footer>
    </main>
  );
}
