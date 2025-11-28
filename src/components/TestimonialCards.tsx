"use client";
import { Boxes } from "./ui/background-boxes";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const devLearningTestimonials = [
  {
    quote:
      "Before joining this platform, I struggled with basic HTML and CSS. Now I can build complete responsive websites with confidence!",
    name: "Aarav Sharma",
    title: "Frontend Developer Trainee"
  },
  {
    quote:
      "I never understood JavaScript deeply until I started learning here. The explanations and projects made everything crystal clear.",
    name: "Riya Patel",
    title: "JavaScript Learner"
  },
  {
    quote:
      "The MERN stack course helped me move from beginner to building full-stack applications. The projects really boosted my confidence.",
    name: "Kabir Mehta",
    title: "Full Stack MERN Student"
  },
  {
    quote:
      "Amazing mentors, structured roadmap, and hands-on practice. This platform made learning development fun and easy.",
    name: "Sneha Verma",
    title: "React.js Developer Intern"
  },
  {
    quote:
      "I used to fear backend development. Now I can confidently work with APIs, authentication, and databases thanks to this training.",
    name: "Aditya Rao",
    title: "Node.js Backend Learner"
  }
];



function learningTestimonials() {
  return (
    <div className="h-[40rem] w-full dark:bg-black dark:bg-grid-white/[0.2] relative flex flex-col items-center justify-center overflow-hidden">
        <h2 className="text-3xl font-bold text-center mb-8 z-10">Hear our Harmony: Learning of success</h2>
        <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-7xl ">
              <Boxes/>
                <InfiniteMovingCards
                items={devLearningTestimonials}
                direction="right"
                speed="normal"
                 />
            </div>
        </div>
    </div>
  )
}

export default learningTestimonials

