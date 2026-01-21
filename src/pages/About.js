"use client"
import { Link } from "react-router-dom"
import { useState } from "react"
import { useJoinModal } from "../context/ModalContext";
import vm1 from "../assets/images/about/vm-img1.png";
import vm2 from "../assets/images/about/vm-img2.png";
import mainimg from "../assets/images/about/about-img1.png";
import img1 from "../assets/images/about/about-img2.png";
import img2 from "../assets/images/about/about-img3.png";

export default function About() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  const features = [
    {
      title: "Complete Education ERP",
      description: "End-to-end management for institutions of all sizes",
      accent: "bg-orange-600",
    },
    {
      title: "Learning Ecosystem",
      description: "Online, offline & hybrid learning with real outcomes",
      accent: "bg-blue-800",
    },
    {
      title: "Talent Marketplace",
      description: "Connect skills with opportunities seamlessly",
      accent: "bg-yellow-500",
    },
  ];

  const { openJoinModal } = useJoinModal();

  return (
    <main className="bg-white font-serif">
      {/* About / Hero Section */}
      <section className="bg-gradient-to-r from-[#F5F1E8] to-white px-6 py-10 md:py-18 lg:py-26 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div
            className="grid grid-cols-1 md:grid-cols-[3fr_2fr] lg:grid-cols-[2fr_1fr] xl:grid-cols-[5fr_3fr] gap-6 items-center"
          >
            <div className="flex flex-col items-start px-4 md:px-10 lg:px-14 text-left space-y-8">
              <h1
                className="font-serif font-semibold text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-snug sm:leading-snug md:leading-tight lg:leading-tight text-center sm:text-left"
              >
                <span className="block">About Novelle</span>
              </h1>

              <p className="text-xl sm:text-xl md:text-xl lg:text-xl text-gray-800 leading-relaxed">
                <span className="block mb-4">
                  Novelle was created to solve fragmentation in education,
                </span>
                <span className="block mb-4">
                  earning, talent and opportunity.
                </span>
              </p>

              <Link href="/contact">
                <button
                  onClick={openJoinModal}
                  className="inline-block font-serif bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-xl transition"
                >
                  Join Community
                </button>
              </Link>
            </div>

            <div className="relative h-96 md:h-[500px] flex items-center justify-center">
              <div className="absolute top-0 right-20 w-32 h-32 bg-blue-600 rounded-full opacity-80"></div>
              <div className="absolute bottom-10 right-0 w-40 h-40 bg-yellow-400 rounded-full opacity-70"></div>
              <img
                src={mainimg}
                alt="Woman reading book"
                className="relative z-10 h-64 md:h-96 w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why We Built Novelle Section */}
      <section className="bg-white px-6 py-10 md:py-18 lg:py-26 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xl sm:text-2xl lg:text-2xl font-semibold text-emerald-800 uppercase tracking-widest mb-3">
              ABOUT US
            </p>
            <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight">
              Why We Built Novelle
            </h2>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-[3fr_2fr] lg:grid-cols-[2fr_1fr] xl:grid-cols-[5fr_3fr] gap-6 items-start"
          >
            {/* Left Content */}
            <div className="flex flex-col px-4 md:px-10 lg:px-14 space-y-6 text-left">
              <p className="text-xl font-meduium text-gray-900 mb-1">
                Novelle was created to solve fragmentation in education, <br /> learning,
                talent, and opportunity.
              </p>

              <ul className="space-y-4">
                {[
                  "Institutions struggle with multiple disconnected tools",
                  "Learners struggle with direction and clear pathways",
                  "Freelancers struggle with visibility and opportunities",
                  "Clients struggle to find the right verified talent",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-gray-900 mt-1 text-lg">•</span>
                    <span className="text-gray-700 text-base md:text-lg">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-2xl sm:text-2xl md:text-2xl lg:text-2xl text-gray-800 leading-relaxed">
                Novelle connects everything into one ecosystem.
              </p>
            </div>
            <div className="relative w-full flex justify-center items-center">
              <div className="relative w-full max-w-[520px] h-[340px] sm:h-[380px] md:h-[440px] lg:h-[480px]">
                <div className="absolute top-0 left-0 w-[200px] h-[200px] sm:w-[220px] sm:h-[220px] md:w-[240px] md:h-[240px] bg-orange-500 rounded-3xl overflow-hidden shadow-2xl z-10">
                  <img
                    src={img1}
                    alt="Professional woman thumbs up"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute top-6 right-0 w-[200px] h-[220px] sm:w-[220px] sm:h-[240px] md:w-[240px] md:h-[260px] bg-gray-400 rounded-3xl overflow-hidden shadow-2xl z-10">
                  <img
                    src={mainimg}
                    alt="Woman reading book"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-8 w-[260px] h-[160px] sm:w-[300px] sm:h-[180px] md:w-[340px] md:h-[200px] bg-amber-400 rounded-3xl overflow-hidden shadow-2xl z-10">
                  <img
                    src={img2}
                    alt="Professional woman reading"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Diagonal Arrow Icon */}
                <div className=" absolute -top-4 right-16 w-14 h-14 md:w-16 md:h-16 bg-gray-900 rounded-full flex items-center justify-center text-white shadow-xl z-20">
                  <svg
                    className="w-7 h-7 md:w-8 md:h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M7 17L17 7M7 7h10v10"
                    />
                  </svg>
                </div>

                <div className="absolute bottom-12 right-24 w-36 h-14 md:w-44 md:h-16 bg-gray-900 rounded-full flex items-center justify-center shadow-xl z-20">
                  <div className="flex items-center">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-[3px] border-white -mr-3"></div>
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-[3px] border-white z-10"></div>
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-[3px] border-white -ml-3"></div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Vision & Mission Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col items-start p-8 md:p-10 rounded-lg shadow-2xl shadow-gray-400 min-h-[350px] transition-shadow hover:shadow-2xl">
              <div className="w-16 h-20 mb-6">
                <img
                  src={vm1}
                  alt="Vision"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To build a platform where education, skills, talent, and opportunities flow seamlessly, creating a
                  connected ecosystem that empowers everyone to learn, grow, and succeed.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="flex flex-col items-start p-8 md:p-10 rounded-lg shadow-2xl shadow-gray-400 min-h-[350px] transition-shadow hover:shadow-2xl">
              <div className="w-22 h-16 mb-6">
                <img
                  src={vm2}
                  alt="Mission"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>

              <div className="text-left">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  Simplify institutional operations with powerful ERP. Enable continuous learning & upskilling. Create
                  real work opportunities. Build a strong, collaborative community.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="py-12 md:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-xl sm:text-2xl lg:text-2xl font-semibold text-emerald-800 uppercase tracking-widest mb-3">OUR STRENGTHS</p>
            <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight">What Makes Us Different</h2>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      {/* <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {[
              {
                title: "Complete Education ERP",
                description: "End-to-end management for institutions of all sizes",
                color: "orange",
              },
              {
                title: "Learning Ecosystem",
                description: "Online, offline & hybrid learning with real outcomes",
                color: "blue",
              },
              {
                title: "Talent Marketplace",
                description: "Connect skills with opportunities seamlessly",
                color: "yellow",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className={`bg-white p-6 md:p-8 rounded hover:shadow-lg transition-shadow border-l-8 ${feature.color === "orange"
                  ? "border-orange-500"
                  : feature.color === "blue"
                    ? "border-blue-600"
                    : "border-yellow-400"
                  }`}
              >
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-700">{feature.description}</p>
              </div>

            ))}
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">A Complete Growth Ecosystem</h2>
          <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
            Everything you need to learn, work, and grow—all in one place
          </p>
          <Link
            href="/services"
            className="inline-block bg-[#2D5A47] text-white px-8 py-3 rounded hover:bg-[#234038] transition-colors duration-200 font-medium"
          >
            Explore Our Solutions
          </Link>
        </div>
      </section> */}

      {/* Demo Request Section */}
      <section className="bg-gray-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative bg-white rounded-lg shadow-sm px-8 py-10 
                                                  flex flex-col items-center text-center
                                                  max-w-sm mx-auto"
              >
                <span
                  className={`absolute left-0 top-0 h-full w-3 ${feature.accent} rounded-l-lg`}
                />

                <h3 className="text-xl font-serif font-medium text-gray-900 mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-500 text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* Top Content */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight mb-6">
            A Complete Growth Ecosystem
          </h2>
          <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
            Everything you need to learn, work, and grow—all in one place
          </p>
          <Link href="/contact">
            <button className="inline-block font-serif bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-base font-medium transition">
              Explore Our Solutions
            </button>
          </Link>
      </div>
      </section>

      {/* Final CTA Section */}
      <section className=" font-serif py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-60"></div>
        <div className="absolute top-1/2 right-0 w-40 h-40 bg-orange-500 rounded-full translate-x-1/2 opacity-60"></div>
        <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-blue-600 rounded-full translate-y-1/2 opacity-60"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight mb-6">
            Join the Novelle Journey
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Be part of a platform that's transforming how we learn, work, and grow
          </p>
          <Link href="/contact">
            <button className="inline-block bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-base font-medium transition">
              Get Started
            </button>
          </Link>
        </div>
      </section>
    </main>
  )
}
