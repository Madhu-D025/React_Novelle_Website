"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { useJoinModal } from "../context/ModalContext";
import img1 from "../assets/images/community/community-img1.png";
import img2 from "../assets/images/community/community-img2.png";

export default function Community() {
  const [expandedCards, setExpandedCards] = useState({})

  const toggleCard = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const communityProfiles = [
    {
      id: 1,
      name: "Sarah",
      bg: "bg-cyan-400",
      image: "/woman-cyan-background.jpg",
    },
    {
      id: 2,
      name: "Emma",
      bg: "bg-pink-300",
      image: "/woman-pink-background.jpg",
    },
    {
      id: 3,
      name: "Lisa",
      bg: "bg-yellow-400",
      image: "/woman-yellow-background.jpg",
    },
    {
      id: 4,
      name: "Maria",
      bg: "bg-blue-200",
      image: "/woman-blue-background.jpg",
    },
  ]

  const features = [
    {
      id: 1,
      title: "MENTORSHIP & GUIDANCE",
      description: "Connect with experienced professionals who can guide your learning and career journey through 1-on-1 mentorship programs.",
      bg: "bg-[#ece0d1]",
    },
    {
      id: 2,
      title: "PEER LEARNING",
      description: "Study groups, code reviews, project collaborations, and peer-to-peer support that accelerates your growth.",
      bg: "bg-[#fbf7f4]",
    },
    {
      id: 3,
      title: "PRODUCT & STARTUP SUPPORT",
      description: "Get feedback on your ideas, find co-founders, and get support from fellow builders working on their own projects.",
      bg: "bg-[#fbf7f4]",
    },
    {
      id: 4,
      title: "KNOWLEDGE SHARING",
      description: "Ask questions, share experiences, and learn from others in discussion forums, Q&A sessions, and community threads.",
      bg: "bg-[#ece0d1]",
    },
  ]

  const { openJoinModal } = useJoinModal();

  return (
    <main className="w-full font-serif">
      {/* Hero Section */}
      <section className="bg-[#f9fafb] px-6 py-10 md:py-18 lg:py-26 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div
            className="
        grid grid-cols-1
        md:grid-cols-[3fr_2fr]
        lg:grid-cols-[2fr_1fr]
        xl:grid-cols-[5fr_3fr]
        gap-6 items-center
      "
          >
            {/* Left Column */}
            <div className="flex flex-col items-start px-4 md:px-10 lg:px-14 text-left space-y-8">
              <h1 className="
                            font-serif font-semibold text-black
                            text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl
                            leading-snug sm:leading-snug md:leading-tight lg:leading-tight
                            text-center sm:text-left">
                <span className="block ">The Novelle</span>
                <span className="block ">Community</span>
              </h1>

              <p className="text-2xl sm:text-2xl md:text-2xl lg:text-2xl text-gray-800 leading-relaxed">
                <span className="block mb-1">
                  Novelle is a unified digital ecosystem that brings
                </span>
                <span className="block mb-1">
                  together Education ERP, Learning & Courses,
                </span>
                <span className="block mb-1">
                  Freelancing, Talent Hiring, and Community
                </span>
                <span className="block mb-1">
                  collaboration built for institutions, professionals,
                </span>
                <span className="block">
                  learners, and businesses.
                </span>
              </p>

              <Link href="/contact">
                <button onClick={openJoinModal} className="inline-block font-serif bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-xl transition">
                  Join Community
                </button>
              </Link>
            </div>

            {/* Right Column */}
            <div className="relative w-full flex justify-center items-center">
              <div className="relative w-full max-w-[260px] md:max-w-[320px] lg:max-w-[360px] xl:max-w-[400px]">
                <img
                  src={img1}
                  alt="The Novelle Community Collage"
                  className="w-full h-auto object-contain transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* What Happens Here Section */}
      <section className="px-6 py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Heading Section */}
          <div className="text-center mb-16 md:mb-20">
            <p className="text-xl sm:text-2xl lg:text-2xl font-semibold text-emerald-800 uppercase tracking-widest mb-3">
              What Happens Here
            </p>
            <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight mb-6">
              More than just networking—it's a growth engine
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column: Single Combined Image */}
            <div className="relative w-full flex justify-center">
              {/* Replace 'your-combined-image-path.png' with your actual uploaded file path */}
              <img
                src={img2}
                alt="Community Members Collage"
                className="w-full h-auto max-w-[550px] object-contain"
              />
            </div>
            {/* Right Column: 4 Feature Cards in a 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {features.map((feature) => (
                <div
                  key={feature.id}
                  className={`${feature.bg} rounded-[2rem] p-8 md:p-10 flex flex-col justify-start min-h-[280px] transition-transform duration-300 hover:-translate-y-1 shadow-sm`}
                >
                  <h3 className="font-semibold text-slate-800 text-base md:text-lg mb-4 tracking-wider leading-snug">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-base md:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 md:py-24 bg-gradient-to-b from-slate-100 to-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-24 h-24 md:w-32 md:h-32 bg-blue-700 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 left-0 w-28 h-28 md:w-36 md:h-36 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-0 right-0 w-40 h-40 md:w-56 md:h-56 bg-gray-200 rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute top-1/2 right-0 w-28 h-28 md:w-36 md:h-36 bg-yellow-400 rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-blue-700 rounded-full translate-x-1/2 translate-y-1/2" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight mb-6 leading-tight">
            Novelle is not just a platform. It's a community.
          </h2>
          <Link href="/contact">
            <button className="inline-block bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-base font-medium transition">
              JOIN THE COMMUNITY
            </button>
          </Link>
        </div>
      </section>
    </main>
  )
}
