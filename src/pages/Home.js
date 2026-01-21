
"use client"
import { useState } from "react"
import { Link } from "react-router-dom"
import { FaArrowCircleRight } from "react-icons/fa"
import { useJoinModal } from "../context/ModalContext";
import img1 from "../assets/images/home/Home1.png";
import img2 from "../assets/images/home/Home2.png";
import cardimg1 from "../assets/images/home/oa1.png";
import cardimg2 from "../assets/images/home/oa2.png";
import cardimg3 from "../assets/images/home/oa3.png";
import cardimg4 from "../assets/images/home/oa4.png";
import cardimg5 from "../assets/images/home/oa5.png";
import cardimg6 from "../assets/images/home/oa6.png";

const Home = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(0)

  const faqItems = [
    {
      question: "What services does NOVELLE offer?",
      answer:
        "Complete digital solutions for Education: ERP (Admin/Teacher/Student/Parent), School ERP Platform, Freelance hiring platform, and Learning Application (Courses & certification)",
    },
    {
      question: "How much does School ERP cost?",
      answer:
        "Our School ERP pricing is flexible and tailored to your institution size and requirements. Contact our sales team for a detailed quote.",
    },
    {
      question: "Do you provide support and training?",
      answer:
        "Yes, we provide comprehensive support and training for all our solutions, including onboarding, documentation, and 24/7 customer support.",
    },
    {
      question: "Can we keep our existing website?",
      answer: "Our solutions are designed to integrate seamlessly with your existing systems and infrastructure.",
    },
  ]

  const features = [
    {
      icon: "🏫",
      title: "Run Educational Institutions",
      description: "Manage schools, colleges & institutions using a powerful ERP system",
    },
    {
      icon: "📚",
      title: "Learn New-Age",
      description: "Access online & offline courses designed for real-world excellence",
    },
    {
      icon: "💼",
      title: "Find Freelance Projects",
      description: "Discover projects or hire skilled talents from our certified community",
    },
    {
      icon: "🎓",
      title: "Attend Workshops & Events",
      description: "Join workshops, seminars & bootcamps to stay ahead",
    },
  ]

  const benefits = [
    { title: "All-in-One Platform", description: "ERP + Learning + Talent in one unified ecosystem" },
    { title: "Flexible Access", description: "Online & offline friendly for all scenarios" },
    { title: "Scalable Solution", description: "Modular, scalable & future-ready architecture" },
    { title: "Community Driven", description: "Built for collaboration and growth together" },
  ]

  const audiences = [
    { name: "Educational Institutions", color: "bg-orange-500", icon: "🏫" },
    { name: "Students & Learners", color: "bg-pink-300", icon: "📖" },
    { name: "Educators & Trainers", color: "bg-teal-600", icon: "👨‍🏫" },
    { name: "Freelancers & Professionals", color: "bg-blue-200", icon: "💼" },
    { name: "Startups & Enterprises", color: "bg-yellow-400", icon: "🚀" },
    { name: "Founders & Builders", color: "bg-cyan-300", icon: "🏗️" },
  ]

  const { openJoinModal } = useJoinModal();

  return (
    <div className="bg-white font-serif">
      <section className="bg-[#F7F7F2] pt-16 pb-2 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 items-start mb-2">
            <div className="w-full px-4 sm:px-6 lg:px-0">
              <h1 className="
                            font-serif font-semibold text-black
                            text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-6xl
                            leading-snug sm:leading-snug md:leading-tight lg:leading-tight
                            mb-6
                            text-center sm:text-left">
                <span className="block mb-4">Novelle</span>
                <span className="block mb-4">One Platform.</span>
                <span className="block">Infinite Growth.</span>
              </h1>
            </div>


            <div className="space-y-8 max-w-2xl">
              <p className="mt-6 text-xl sm:text-xl md:text-xl lg:text-xl text-gray-800 leading-relaxed">
                <span className="block mb-1">
                  Novelle is a unified digital ecosystem that brings
                </span>
                <span className="block mb-1">
                  together Education ERP, Learning & Courses, Freelancing,
                </span>
                <span className="block mb-1">
                  Talent Hiring, and Community collaboration—built for institutions,
                </span>
                <span className="block">
                  professionals, learners, and businesses.
                </span>
              </p>
              <div className="flex gap-4 flex-wrap">
                <a
                  href="#explore"
                  className="text-xl px-6 py-3 border border-green-800 text-gray-800 hover:bg-gray-100 transition"
                >
                  Explore
                </a>
                <Link href="/contact">
                  <button onClick={openJoinModal} className="text-xl inline-block font-serif bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-base font-medium transition">
                    Join Community
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Shapes Section */}
          <div className="w-full overflow-hidden py-6 sm:py-6 lg:py-6">
            <div className="flex items-center justify-center gap-0 flex-wrap lg:flex-nowrap px-4 sm:px-6 lg:px-8">
              <div className="hidden sm:block w-16 sm:w-20 md:w-24 lg:w-32 h-32 sm:h-40 md:h-48 lg:h-64 bg-blue-600 rounded-l-full flex-shrink-0"></div>
              <div className="hidden sm:block w-16 sm:w-20 md:w-24 lg:w-32 h-32 sm:h-40 md:h-48 lg:h-64 bg-orange-500 rounded-l-full flex-shrink-0"></div>
              <div className="w-32 sm:w-40 md:w-48 lg:w-56 h-32 sm:h-40 md:h-48 lg:h-56 bg-yellow-400 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 shadow-lg">
                <img src={img2 || "/placeholder.svg"} alt="User 1" className="w-full h-full object-cover" />
              </div>
              <div className="hidden sm:block w-32 sm:w-40 md:w-48 lg:w-56 h-32 sm:h-40 md:h-48 lg:h-56 bg-blue-700 rounded-b-full flex-shrink-0"></div>
              <div className="w-32 sm:w-40 md:w-48 lg:w-56 h-32 sm:h-40 md:h-48 lg:h-56 bg-yellow-400 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 shadow-lg">
                <img src={img1 || "/placeholder.svg"} alt="User 2" className="w-full h-full object-cover" />
              </div>
              <div className="hidden sm:block w-16 h-20 sm:w-20 sm:h-28 md:w-24 md:h-36 lg:w-32 lg:h-48 xl:w-40 xl:h-56 bg-orange-500 rounded-tr-full flex-shrink-0"></div>
            </div>
          </div>
          {/* Legend */}
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-2xl font-medium">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="text-gray-700">Learn</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Build</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-600 rounded-full"></div>
              <span className="text-gray-700">Work</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span className="text-gray-700">Manage</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
              <span className="text-gray-700">Grow</span>
            </div>
          </div>
        </div>
      </section>



      {/* Features Section */}
      <section className="bg-[#FBFCFA] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xl sm:text-2xl lg:text-2xl font-semibold text-emerald-800 uppercase tracking-widest mb-3">
              FEATURES
            </p>
            <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight mb-6">
              What You Can Do with Novelle
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {/* Card 1 - Attend Workshops & Events (matches 1st image: large top-right curve, green + red circles) */}
            <div className="relative bg-[#F7F7F2] p-6 sm:p-7 min-h-[260px]
                  rounded-bl-2xl 
                  rounded-tr-[140px] sm:rounded-tr-[180px] lg:rounded-tr-[220px]
                  border border-gray-300 overflow-hidden">
              {/* Icon - teal square behind, yellow circle overlapping lower-right */}
              <div className="absolute top-6 left-6">
                <div className="relative">
                  <span className="absolute -top-2 -left-2 w-8 h-8 bg-emerald-300 rounded-sm"></span>
                  <span className="w-10 h-10 bg-yellow-400 rounded-full block"></span>
                </div>
              </div>
              {/* Content */}
              <div className="mt-20 pr-8">
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-gray-900 mb-4 leading-snug">
                  Run Educational Institutions
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-[90%]">
                  Manage schools, colleges & institutes using a powerful ERP system
                </p>
              </div>
            </div>
            {/* Card 2 - Find Freelance Projects (matches 2nd image: small top-right rounding, blue vertical + pink horizontal) */}
            <div className="relative bg-[#F7F7F7F2] p-6 sm:p-7 min-h-[260px]
                rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl
                rounded-br-[140px] sm:rounded-br-[180px] lg:rounded-br-[220px]
                border border-gray-300 overflow-hidden">
              {/* Icon (kept on top-left as original) */}
              <div className="absolute top-6 left-6 space-y-2">
                <span className="w-5 h-10 bg-yellow-400 rounded-full block"></span>
                <span className="w-14 h-5 bg-orange-400 rounded-full block"></span>
              </div>
              {/* Content - removed pr-8 and max-w since curve is now bottom-right */}
              <div className="mt-20">
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-gray-900 mb-4 leading-snug">
                  Learn New-Age Skills
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Access online & offline courses designed for real-world outcomes
                </p>
              </div>
            </div>

            {/* Card 3 - Learn New-Age Skills (matches 3rd image: small top-right rounding, yellow vertical + orange horizontal) */}

            <div className="relative bg-[#F7F7F2] p-6 sm:p-7 min-h-[260px]
                  rounded-bl-2xl rounded-tr-2xl 
                  border border-gray-300">
              {/* Icon - blue tall capsule on top, pink wide capsule below */}
              <div className="absolute top-6 left-6 space-y-2">
                <span className="w-5 h-10 bg-blue-600 rounded-full block"></span>
                <span className="w-14 h-5 bg-pink-300 rounded-full block"></span>
              </div>
              {/* Content */}
              <div className="mt-20">
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-gray-900 mb-4 leading-snug">
                  Find Freelance Projects
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Discover projects or hire skilled talent from our verified community
                </p>
              </div>
            </div>

            {/* Card 4 - Run Educational Institutions (matches 4th image: large top-right curve, teal square + yellow circle overlapping) */}
            <div className="relative bg-[#F7F7F2] p-6 sm:p-7 min-h-[260px]
                  rounded-bl-2xl 
                  rounded-tr-[140px] sm:rounded-tr-[180px] lg:rounded-tr-[220px]
                  border border-gray-300 overflow-hidden">
              {/* Icon - green large circle + small red circle side-by-side, centers aligned */}
              <div className="absolute top-6 left-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-green-500 rounded-full"></span>
                <span className="w-4 h-4 bg-red-500 rounded-full"></span>
              </div>
              {/* Content */}
              <div className="mt-20 pr-8">
                <h3 className="text-xl sm:text-2xl font-serif font-medium text-gray-900 mb-4 leading-snug">
                  Attend Workshops & Events
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-[90%]">
                  Join workshops, seminars & bootcamps to stay ahead
                </p>
              </div>
            </div>
          </div>


        </div>
      </section>




      {/* Why Choose Section */}
      <section className="bg-[#F7F7F2] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-2 items-center">
          {/* LEFT CONTENT */}
          <div className="pl-14">
            <p className="text-xl sm:text-2xl lg:text-2xl font-semibold text-emerald-700 uppercase tracking-widest mb-3">
              WHY CHOOSE US
            </p>

            <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight mb-8">
              Why Novelle?
            </h2>

            <div className="space-y-4 max-w-md">
              {benefits.map((benefit, index) => (
                <div key={index}>
                  <h3 className="text-xl font-meduium text-gray-900 mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT DESIGN BLOCK */}
          <div className="relative flex justify-center lg:justify-center">

            {/* Dotted Border */}
            <div className="relative w-[360px] h-[360px] rounded-[48px] border-2 border-dashed border-gray-300 p-3">

              {/* Inner Grid */}
              <div className="grid grid-cols-2 grid-rows-2 w-full h-full rounded-[40px] overflow-hidden">

                {/* Top Left */}
                <div className="bg-yellow-400 rounded-br-[80px]" />

                {/* Top Right */}
                <div className="bg-[#1F4D3A] rounded-bl-[80px] flex items-end justify-center overflow-hidden">
                  <img
                    src={img1}
                    alt="Student"
                    className="w-24 h-24 sm:w-32 sm:h-32 lg:w-38 lg:h-40 overflow-hidden"
                  />
                </div>

                {/* Bottom Left */}
                <div className="bg-[#1F4D3A] rounded-tr-[80px] flex items-end justify-center overflow-hidden">
                  <img
                    src={img2}
                    alt="Student"
                    className="w-24 h-24 sm:w-32 sm:h-32 lg:w-38 lg:h-40 overflow-hidden"
                  />
                </div>

                {/* Bottom Right */}
                <div className="bg-yellow-400 rounded-tl-[80px]" />
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* Audience Section */}
      <section className="bg-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-8">
            <p className="text-xl sm:text-2xl lg:text-2xl font-semibold text-emerald-800 uppercase tracking-widest mb-3">
              OUR AUDIENCE
            </p>
            <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight">
              Who Novelle Is For
            </h2>
          </div>
          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-20 p-14">
            {/* Card 1 */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-200 transform transition duration-300 hover:scale-105 hover:shadow-xl">
              <img
                src={cardimg1}
                alt="Educational Institutions"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Card 2 */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-200 transform transition duration-300 hover:scale-105 hover:shadow-xl">
              <img
                src={cardimg2}
                alt="Students & Learners"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Card 3 */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-200 transform transition duration-300 hover:scale-105 hover:shadow-xl">
              <img
                src={cardimg3}
                alt="Educators & Trainers"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Card 4 */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-200 transform transition duration-300 hover:scale-105 hover:shadow-xl">
              <img
                src={cardimg4}
                alt="Freelancers & Professionals"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Card 5 */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-200 transform transition duration-300 hover:scale-105 hover:shadow-xl">
              <img
                src={cardimg5}
                alt="Startups & Enterprises"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Card 6 */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-200 transform transition duration-300 hover:scale-105 hover:shadow-xl">
              <img
                src={cardimg6}
                alt="Founders & Builders"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>


      {/* FAQ Section */}
      <section className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left Content */}
          <div className="pl-0 sm:pl-10 lg:pl-14">
            <p className="text-xl sm:text-2xl lg:text-2xl font-semibold text-emerald-800 uppercase tracking-widest mb-3">
              SOLUTIONS
            </p>
            <h2
              className="font-serif  font-semibold text-gray-900 leading-none text-[32px] sm:text-[40px] lg:text-[48px] mb-6"
            >
              Frequently Asked <br /> Questions
            </h2>
          </div>
          {/* Right Accordion */}
          <div className="space-y-6 max-w-xl mx-auto lg:mx-0">
            {faqItems.map((item, index) => {
              const isOpen = expandedFAQ === index
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl px-8 py-6 shadow-[0_12px_40px_rgba(0,0,0,0.15)]"
                >
                  <button
                    onClick={() => setExpandedFAQ(isOpen ? null : index)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <span
                      className="font-serif  font-medium text-gray-900 text-[18px] sm:text-[22px] lg:text-[24px] leading-[150%] pr-6"
                    >
                      {item.question}
                    </span>

                    {/* Icon */}
                    <span
                      className={`flex items-center justify-center 
                                                        w-10 h-10 rounded-full 
                                                        bg-[#1E293B] text-white 
                                                        transform transition-transform duration-300 
                                                        ${isOpen ? "rotate-90" : ""}`}
                    >
                      <FaArrowCircleRight className="w-5 h-5" />
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      className="mt-5 font-serif  font-normal text-gray-600 text-[16px] sm:text-[18px] lg:text-[20px] leading-[150%]"
                    >
                      <ul className="list-disc pl-5 space-y-2">
                        {Array.isArray(item.answer)
                          ? item.answer.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))
                          : <p>{item.answer}</p>}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

