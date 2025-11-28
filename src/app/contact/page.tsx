import { BackgroundBeams } from '@/components/ui/background-beams'

function Page() {
  return (
    <div className="relative min-h-screen bg-slate-900 py-24 px-4 flex items-center justify-center overflow-hidden">

      <BackgroundBeams />

      <div className="relative z-10 w-full max-w-lg bg-transparent  p-8 rounded-xl">

        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-6xl text-center font-sans font-bold mb-8 text-white">Contact Us</h1>
          <p className="text-neutral-300 mt-3 text-sm md:text-base">
            We're here to help with any questions about our courses, program, or events. Reach out and let us know how we can assist you in your learning journey
          </p>
        </div>

        <form className="space-y-5">

          <input
            type="email"
            placeholder="Your email address"
            className="w-full p-3 rounded-lg bg-neutral-950  border border-white/10 text-white placeholder-gray-600
            focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-600 transition backdrop-blur-sm"
          />

          <textarea
            placeholder="Your message" rows={4}
            className="w-full p-3 rounded-lg bg-neutral-950 border border-white/10 text-white placeholder-gray-600 
            focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-600 transition backdrop-blur-sm"
          ></textarea>

          <div className="flex justify-start">
            <button
              type="submit"
              className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-black font-semibold rounded-md 
              shadow-md hover:shadow-teal-500/40 transition-all text-sm"
            >
              Send message
            </button>
          </div>

        </form>
      </div>

    </div>
  )
}

export default Page
