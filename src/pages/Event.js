"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { FaArrowCircleRight } from "react-icons/fa"
import { useJoinModal } from "../context/ModalContext";
import img1 from "../assets/images/event/event-img1.png";
import img2 from "../assets/images/event/event-imga1.png";
import img3 from "../assets/images/event/event-imga2.png";
import mainimg from "../assets/images/event/event-main-img1.png";

export default function Event() {
  const [expandedFAQ, setExpandedFAQ] = useState(0)
  const [registeredEvents, setRegisteredEvents] = useState(new Set())

  // Home.js FAQ data (copied exactly)
  const faqItems = [
    {
      question: "What services does NOVELLE offer?",
      answer:
        "Complete digital solutions for Education ERP (Admin/Teacher/Student/Parent), School ERP Platform, Freelance hiring platform, and Learning Application (Courses & certification)",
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

  const toggleFaq = (id) => {
    setExpandedFAQ(expandedFAQ === id ? null : id)
  }

  const handleRegister = (eventId) => {
    setRegisteredEvents((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(eventId)) {
        newSet.delete(eventId)
      } else {
        newSet.add(eventId)
      }
      return newSet
    })
  }

  // Decorative circles for hero section
  const circleColors = [
    "bg-yellow-400",
    "bg-green-700",
    "bg-orange-500",
    "bg-blue-600",
    "bg-white border-2 border-gray-300",
    "bg-green-600",
  ]

  // Event data
  const events = [
    {
      id: 1,
      date: "Jun 15 • 10:00 IST",
      title: "School ERP Live Demo & Q&A",
      speaker: "Kabir Koravar",
      role: "CTO NOVELLE",
      image: "/school-erp-demo.jpg",
    },
    {
      id: 2,
      date: "Jun 18 • 2:00 IST",
      title: "Modern UI/UX for EdTech Platforms",
      speaker: "Lalit Singhi",
      role: "Lead Designer",
      image: "/modern-ui-ux-design.jpg",
    },
    {
      id: 3,
      date: "Jun 15 • 3:00 IST",
      title: "Hands-on learning",
      speaker: "Aruna Mevada",
      role: "CTO NOVELLE",
      image: "/hands-on-learning-workshop.jpg",
    },
    {
      id: 4,
      date: "Jun 20 • 4:00 IST",
      title: "Real-world insights",
      speaker: "Abhay Maheswari",
      role: "Lead Designer",
      image: "/real-world-insights.jpg",
    },
  ]

  const { openJoinModal } = useJoinModal();

  return (
    <main className="min-h-screen bg-white font-serif">
      {/* Hero Section */}
      <section className="bg-[#f9fafb] px-6 py-10 md:py-18 lg:py-26 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div
            className="
        grid grid-cols-1
        md:grid-cols-[3fr_2fr]
        lg:grid-cols-[2fr_1fr]
        xl:grid-cols-[7fr_3fr]
        gap-6 items-center
      "
          >
            {/* Left Column */}
            <div className="flex flex-col items-start px-4 md:px-10 lg:px-14 text-left space-y-8">
              <h1 className="
                            font-serif font-semibold text-black
                            text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl
                            leading-snug sm:leading-snug md:leading-tight lg:leading-tight
                            text-center sm:text-left">
                <span className="block ">Workshops, Seminars &</span>
                <span className="block ">Events</span>
              </h1>
              <p className="text-2xl sm:text-2xl md:text-2xl lg:text-2xl text-gray-800 leading-relaxed">
                <span className="block mb-1">
                  Join our upcoming events to explore School ERP, Delta Hire,
                </span>
                <span className="block mb-1">
                  Learning Platform and modern web design soluctions.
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
                  src={mainimg}
                  alt="The Novelle Community Collage"
                  className="w-full h-auto object-contain transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Featured Video Section */}
      <section className="px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="relative bg-gray-900 rounded-lg overflow-hidden shadow-xl">
            <img
              src={img1}
              alt="Featured video"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <button className="mb-4 flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition duration-300">
                <svg className="w-8 h-8 text-white fill-current ml-1" viewBox="0 0 24 24">
                  <path d="M5 3l14 9-14 9V3z" />
                </svg>
              </button>
              <div className="text-center">
                <p className="text-sm text-gray-300 mb-2">WATCH</p>
                <h3 className="text-2xl font-bold text-white">Modern UI/UX for EdTech Platforms</h3>
                <p className="text-gray-300 text-sm mt-2">Design • Lead Designers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid Section */}
      <section className="px-4 py-12 md:px-8 md:py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition duration-300"
              >
                {/* Event Image */}
                <img src={img2} alt={event.title} className="w-full h-48 object-cover" />

                {/* Event Details */}
                <div className="p-6">
                  <p className="text-sm text-gray-500 font-medium mb-2">{event.date}</p>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{event.title}</h3>
                  <div className="mb-6">
                    <p className="text-lg text-gray-800 font-semibold">{event.speaker}</p>
                    <p className="text-gray-600 text-sm">{event.role}</p>
                  </div>

                  {/* Register Button */}
                  <button
                    onClick={() => handleRegister(event.id)}
                    className={`w-full py-3 px-4 rounded font-semibold transition duration-300 ${registeredEvents.has(event.id)
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                  >
                    {registeredEvents.has(event.id) ? "Registered ✓" : "Register"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left Content */}
          <div className="pl-0 sm:pl-10 lg:pl-14">
            <h2
              className="font-serif font-semibold text-gray-900 leading-none text-[32px] sm:text-[40px] lg:text-[48px] mb-6"
            >
              Frequently Asked <br /> Questions
            </h2>
            <p
              className="font-serif  font-normal text-gray-600 text-[16px] sm:text-[18px] lg:text-[20px] leading-[150%] max-w-md"
            >
              Everything you need to know before getting started with application
            </p>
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

      {/* Final CTA Section */}
      <section className=" font-serif py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        {/* Decorative shapes */}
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
