"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import { FaArrowCircleRight } from "react-icons/fa"
import { useJoinModal } from "../context/ModalContext";
import img1 from "../assets/images/learningapplication/la-img1.png";


export default function Services() {
    const [expandedFAQ, setExpandedFAQ] = useState(0)

    const serviceCards = [
        {
            tag: "Institute Management",
            title: "SUPER ADMIN",
            features: [
                "Approve new institutes & verify documents",
                "Manage pricing plans & subscriptions",
                "Control courses, users & certifications",
                "Revenue tracking & commission settings",
            ],
        },
        {
            tag: "Course Management",
            title: "INSTITUTE ADMIN",
            features: [
                "Create institute branding & profile",
                "Add faculty & assign course ownership",
                "Build courses with videos & materials",
                "Manage student enrolments & batches",
            ],
        },
        {
            tag: "Content Delivery",
            title: "FACULTY",
            features: [
                "Upload videos, PDFs & lesson materials",
                "Grade submissions & provide feedback",
                "Monitor individual student progress",
                "Live class scheduling & attendance",
            ],
        },
        {
            tag: "Real-Time Monitoring",
            title: "STUDENT",
            features: [
                "Browse & enroll in institute courses",
                "Submit assignments & take quizzes",
                "View grades & instructor feedback",
                "Download certificates after completion",
            ],
        },
    ]



    const features = [
        {
            title: "Complete Online Campus",
            description: "Courses → Learning → Certificates in one place.",
            accent: "bg-yellow-400",
        },
        {
            title: "Automated Workflows",
            description: "Payments, certificates, and more are auto-generated.",
            accent: "bg-green-800",
        },
        {
            title: "Real-Time Tracking",
            description: "Track progress, revenue, and performance with reports.",
            accent: "bg-yellow-400",
        },
    ];

    // Updated FAQ items matching Home.js style and Services context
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

    const { openJoinModal } = useJoinModal();

    return (
        <main className="min-h-screen font-serif bg-white">
            {/* Learning Application Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-semibold text-gray-900 leading-tight mb-6">Learning Application</h2>
                        <p className="text-gray-800 max-w-5xl sm:text-2xl font-medium font-serif mx-auto mb-6">
                            Online campus for institutes to run courses, track learning, and issue <br/> certificates digitally.
                        </p>
                        <Link href="/contact">
                            <button onClick={openJoinModal} className="inline-block font-serif bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-base font-medium transition">
                                Join Community
                            </button>
                        </Link>
                    </div>

                    {/* Dashboard Mockup */}
                    <div className="relative flex justify-center items-center">
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden w-full max-w-lg sm:max-w-xl md:max-w-2xl">
                            <img
                                src={img1}
                                alt="Learning Application Dashboard"
                                className="w-full h-auto object-contain mx-auto"
                            />
                        </div>
                    </div>


                </div>
            </section>

            {/* Service Cards Section */}
            <section className="bg-white font-serif py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {serviceCards.map((card, index) => (
                            <div
                                key={index}
                                className="relative bg-[#F3E8DB] text-gray-900 rounded-[12px] px-10 py-14 min-h-[340px] flex flex-col justify-center"
                            >
                                {/* Top Tag */}
                                <span
                                    className="inline-block w-fit mb-6 px-4 py-2 rounded-md bg-white text-sm font-medium text-green-800"
                                >
                                    {card.tag}
                                </span>

                                {/* Title */}
                                <h3
                                    className="font-semibold text-2xl sm:text-3xl text-gray-900 mb-6"
                                >
                                    {card.title}
                                </h3>

                                {/* Features */}
                                <ul className="space-y-3">
                                    {card.features.map((feature, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start text-base text-gray-700"
                                        >
                                            <span className="mr-3 text-lg leading-none">•</span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* Demo Request Section */}
            <section className="bg-gray-100 py-20 px-4 sm:px-6 lg:px-8">
                {/* Top Content */}
                <div className="max-w-5xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-semibold text-gray-900 leading-tight mb-6">
                        Take your institute online. Request a <br/> personalized demo.
                    </h2>
                    <Link href="/contact">
                        <button className="inline-block font-serif bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-base font-medium transition">
                            Explore Our Solutions
                        </button>
                    </Link>
                </div>

                {/* Cards */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="relative bg-white rounded-lg shadow-sm px-8 py-10 
                                            flex flex-col items-center text-center
                                            max-w-sm mx-auto"
                            >
                                {/* Left Accent Bar */}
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
