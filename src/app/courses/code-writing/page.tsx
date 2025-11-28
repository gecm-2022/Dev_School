"use client";

import Image from "next/image";

export default function CodeWriting() {
  return (
    <div className="min-h-screen bg-black px-4 py-20 pt-36 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-black border border-white/10 rounded-2xl p-10 shadow-xl shadow-blue-500/10">

        <h1 className="text-4xl md:text-6xl text-white font-bold mb-6">
          Code Writing
        </h1>

        <p className="text-neutral-300 text-lg max-w-2xl mb-10">
          Learn how to write clean, readable, efficient, and scalable code. 
          Develop a professional coding style used by top engineers.
        </p>

        <div className="w-full overflow-hidden rounded-xl mb-10">
          <Image
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
            width={1600}
            height={900}
            alt="Code Writing"
            className="w-full h-72 md:h-[400px] object-cover rounded-xl shadow-lg"
          />
        </div>

        <h2 className="text-3xl font-semibold text-white mb-4">What You Will Learn</h2>

        <ul className="space-y-3 text-neutral-300 text-base mb-10">
          <li>✔ Clean code principles</li>
          <li>✔ Naming conventions</li>
          <li>✔ Writing maintainable code</li>
          <li>✔ Refactoring techniques</li>
        </ul>

        <h2 className="text-3xl font-semibold text-white mb-4">Course Curriculum</h2>

        <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4 text-neutral-300">
          <div className="flex justify-between"><p>Clean Code Basics</p><span>20 min</span></div>
          <div className="flex justify-between"><p>Refactoring Techniques</p><span>30 min</span></div>
          <div className="flex justify-between"><p>Debugging Hygiene</p><span>25 min</span></div>
          <div className="flex justify-between"><p>Professional Practices</p><span>35 min</span></div>
        </div>

        <div className="mt-12 flex gap-4">
          <button className="px-6 py-2 bg-white text-black font-semibold rounded-lg text-sm">
            Enroll Now
          </button>
          <button className="px-6 py-2 border border-white/20 text-white font-semibold rounded-lg text-sm">
            Try Demo →
          </button>
        </div>
      </div>
    </div>
  );
}
