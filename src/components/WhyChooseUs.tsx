"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const devSchoolContent = [
  {
    title: "Kickstart Your Development Journey with Us",
    description:
      "Begin your path to becoming a skilled developer with personalized learning designed around your pace and goals. From writing your first line of code to building full-stack applications, we guide you at every step."
  },
  {
    title: "Learn from Industry-Level Developers",
    description:
      "Our mentors are experienced software engineers and tech professionals who bring real-world project insights into every session, helping you grow with practical, industry-ready skills."
  },
  {
    title: "Courses for All Levels — Beginner to Advanced",
    description:
      "Whether you’re just starting out or aiming to polish advanced development techniques, we offer structured, hands-on programs tailored to different experience levels."
  },
  {
    title: "Modern Tools & Technology for Smarter Learning",
    description:
      "Learn using the latest tools, interactive coding environments, project-based tasks, and AI-powered assistance to make your development journey engaging and effective."
  },
  {
    title: "Join a Community of Passionate Developers",
    description:
      "Connect with other learners, collaborate on real projects, participate in hackathons, and grow together in a supportive tech community."
  }
];

function WhyChooseUs() {
  return (
    <div>
        <StickyScroll content={devSchoolContent}/>
    </div>
  )
}

export default WhyChooseUs  