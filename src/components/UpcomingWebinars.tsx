'use client'
import Link from "next/link"
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinars() {

  const featuredWebinars = [
  {
    title: 'JavaScript Fundamentals',
    description:
      'Learn the core concepts of JavaScript including variables, functions, loops, and real-world examples.',
    slug: 'javascript-fundamentals',
    isFeatured: true,
  },
  {
    title: 'Mastering React.js',
    description:
      'Understand components, hooks, state management, and build dynamic user interfaces with React.',
    slug: 'mastering-reactjs',
    isFeatured: true,
  },
  {
    title: 'Node.js & Express Crash Course',
    description:
      'Get hands-on with building backend APIs, routing, middleware, and RESTful services.',
    slug: 'nodejs-express-crash-course',
    isFeatured: true,
  },
  {
    title: 'Full Stack Development Essentials',
    description:
      'A complete overview of frontend and backend development, databases, and deployment.',
    slug: 'full-stack-development-essentials',
    isFeatured: true,
  },
  {
    title: 'DevOps & CI/CD Introduction',
    description:
      'Learn how automation, pipelines, and cloud deployment improve development workflows.',
    slug: 'devops-ci-cd-introduction',
    isFeatured: true,
  },
  {
    title: 'System Design for Beginners',
    description:
      'Understand scalability, load balancing, databases, caching, and designing real-world systems.',
    slug: 'system-design-for-beginners',
    isFeatured: true,
  },
];


  return (
    <div className="p-12 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">FEATURED WEBINARS</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">Enhance Your Learning Journey</p>
        </div>

        <div className="mt-10">
          <HoverEffect
          items={featuredWebinars?.map(webinar => (
            {
              title: webinar.title,
              description: webinar.description,
              link: '/'
            }
          ))}
          />
        </div>

        <div className="mt-10 text-center">
          <Link href={"/"}
          className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
          >
            View All webinars
          </Link>
        </div>
      </div>
    </div>
  )
}

export default UpcomingWebinars