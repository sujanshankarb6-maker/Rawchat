import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const topics = [
  {
    text: "Python",
    img: "/python2.png",
    desc: "Lets discuss everything related to Python",
    slug: "Python-discussion-new",
  },
  {
    text: "JavaScript",
    img: "/js.png",
    desc: "Talk about JS, frameworks, and modern web development",
    slug: "Js-discussion-new",
  },
  {
    text: "React",
    img: "/react.png",
    desc: "Discuss React, hooks, components, and best practices",
    slug: "React-discussion-new",
  },
  {
    text: "Next.js",
    img: "/next.png",
    desc: "Server components, routing, and full-stack Next.js",
    slug: "Nextjs-discussion-new",
  },
  {
    text: "Node.js",
    img: "/nodejs.png",
    desc: "Backend development, APIs, and server-side JavaScript",
    slug: "Nodejs-discussion-new",
  },
  {
    text: "Express.js",
    img: "/express2.png",
    desc: "REST APIs, middleware, and backend architecture",
    slug: "Expressjs-discussion-new",
  },
  {
    text: "MongoDB",
    img: "/mongodb.png",
    desc: "NoSQL databases, schema design, and performance",
    slug: "MongoDB-discussion-new",
  },
  {
    text: "SQL & Databases",
    img: "/sql.png",
    desc: "MySQL, PostgreSQL, queries, and database design",
    slug: "Database-discussion-new",
  },
  {
    text: "Machine Learning",
    img: "/ml.png",
    desc: "Share ideas about AI, ML models, and data science",
    slug: "Machine-learning-discussion-new",
  },
  {
    text: "DevOps",
    img: "/devops.png",
    desc: "CI/CD, Docker, cloud, and deployment discussions",
    slug: "Devops-discussion-new",
  },
 
  {
    text: "Cloud Computing",
    img: "/cloud.png",
    desc: "AWS, Azure, GCP, and cloud architecture",
    slug: "Cloud-discussion-new",
  },
  {
    text: "C",
    img: "/c.png",
    desc: "Core programming concepts and system-level programming",
    slug: "C-discussion-new",
  },
  {
    text: "C++",
    img: "/c++.png",
    desc: "STL, DSA, performance, and competitive programming",
    slug: "Cpp-discussion-new",
  },
  {
    text: "Java",
    img: "/java.png",
    desc: "OOPs, Spring, backend systems, and interviews",
    slug: "Java-discussion-new",
  },
  {
    text: "DSA & Competitive Programming",
    img: "/dsa.png",
    desc: "Data structures, algorithms, and problem solving",
    slug: "Dsa-discussion-new",
  },
  {
    text: "Cyber Security",
    img: "/cybersecurity.png",
    desc: "Ethical hacking, security tools, and best practices",
    slug: "Cyber-security-discussion-new",
  },
 
  {
    text: "Career & Placements",
    img: "/career.png",
    desc: "Internships, resumes, interviews, and job prep",
    slug: "Career-discussion-new",
  },

  
  {
    text: "Any Topic",
    img: "/speak.png",
    desc: "Discuss anything you like here",
    slug: "general-discussion-new",
  },
];



const Forums = () => {
  return (
    <div className="container mx-auto my-28 px-4">
      <h1 className="text-4xl text-center font-bold mb-12">
        Discussion Forums
      </h1>

      {/* GRID ensures equal alignment */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {topics.map((topic) => (
          <div
            key={topic.slug}
            className="bg-slate-600 text-white
                       rounded-2xl shadow-lg hover:shadow-2xl
                       transition-transform hover:-translate-y-2
                       p-8 text-center
                       grid grid-rows-[auto_auto_1fr_auto]"
          >
            {/* Image */}
            <div className="mb-6 flex justify-center">
              <Image
                src={topic.img}
                alt={topic.text}
                width={80}
                height={80}
                className="object-contain"
              />
            </div>

            {/* Title */}
            <h2 className="text-2xl font-semibold mb-2">{topic.text}</h2>

            {/* Description (flexible height) */}
            <p className="text-slate-300 mb-6">{topic.desc}</p>

            {/* Button always in last row */}
            <Link href={`/forum/${topic.slug}`} className="self-center">
              <Button className="px-6 py-2 border border-slate-300">
                Discuss Now
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forums;
