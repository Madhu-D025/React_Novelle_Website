"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import toast, { Toaster } from "react-hot-toast";
import { useJoinModal } from "../context/ModalContext";
import img1 from "../assets/images/contact/contact-img1.png";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getFirstValidationError = () => {
    if (!formData.name.trim()) return "Name is required";
    if (formData.name.trim().length < 2) return "Name must be at least 2 characters";

    if (!formData.email.trim()) return "Email is required";
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email))
      return "Invalid email address";

    if (!formData.message.trim()) return "Message is required";
    if (formData.message.trim().length < 10) return "Message must be at least 10 characters";

    return null; // no errors
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const firstError = getFirstValidationError();
    if (firstError) {
      toast.error(firstError);
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((res) => setTimeout(res, 1000));
      setSubmitStatus("success");
      toast.success("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const { openJoinModal } = useJoinModal();

  return (
    <div className="bg-[#f9fafb] font-serif">
      <Toaster position="top-right" reverseOrder={false} />
      <section className="relative overflow-hidden pt-16 pb-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] lg:grid-cols-[2fr_1fr] xl:grid-cols-[7fr_3fr] gap-6 items-center">
            <div className="flex flex-col items-start px-6 md:px-10 lg:px-14 text-left space-y-8">
              <h1
                className="
                  font-serif font-semibold text-black
                  text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl
                  leading-snug sm:leading-snug md:leading-tight lg:leading-tight
                  text-center sm:text-left
                "
              >
                <span className="block">Get in Touch</span>
              </h1>
              <p className="text-2xl sm:text-2xl md:text-2xl lg:text-2xl text-gray-800 leading-relaxed">
                <span className="block mb-1">
                  Have questions or want to collaborate? We'd love to hear from you.
                </span>
              </p>
              <Link to="/contact">
                <button onClick={openJoinModal} className="inline-block font-serif bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-xl transition">
                  Join Community
                </button>
              </Link>
            </div>

            <div className="relative w-full flex justify-center items-center">
              <div className="relative w-full max-w-[280px] md:max-w-[320px] lg:max-w-[360px]">
                <img
                  src={img1}
                  alt="The Novelle Community Collage"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="mt-10 pb-24 px-4 bg-white">
        <div className="mt-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form Card */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-10 lg:p-16">
            <h2 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-serif font-medium text-gray-900 leading-tight">
              Contact us
            </h2>
            <p className="text-gray-500 text-xl mb-12">We're here to help—let's connect and grow.</p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Name */}
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700 tracking-wider">
                    NAME
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 bg-[#f3f4f6] border-none rounded-sm focus:ring-2 focus:ring-[#2d4a3e]"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-700 tracking-wider">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-4 bg-[#f3f4f6] border-none rounded-sm focus:ring-2 focus:ring-[#2d4a3e]"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 tracking-wider">
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-4 bg-[#f3f4f6] border-none rounded-sm focus:ring-2 focus:ring-[#2d4a3e] resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-block font-serif bg-green-800 hover:bg-green-900 text-white px-8 py-3 text-xl transition"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-8">
            {/* Contact Info Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10">
              <h3 className="text-2xl font-serif font-medium text-[#1a3044] mb-6">
                Contact Information
              </h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="mt-1 text-blue-600">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Email</p>
                    <p className="text-base text-gray-600">hello@novelle.com</p>
                    <p className="text-base text-gray-600">support@novelle.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 text-orange-400">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Phone</p>
                    <p className="text-base text-gray-600">+1 97625434856</p>
                    <p className="text-base text-gray-600 italic">
                      Mon-Fri, 9AM-6PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 text-blue-600">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Office</p>
                    <p className="text-base text-gray-600">123 Innovation Drive</p>
                    <p className="text-base text-gray-600">San Francisco, CA 67584</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10 min-h-[260px]">
              <h4 className="text-2xl font-serif font-medium text-[#1a3044] mb-4">
                Response Time
              </h4>
              <p className="text-base text-gray-600 leading-relaxed">
                We typically respond to all inquiries <br /> within 24 hours during
                business days. <br /> For urgent matters, please call our <br /> phone
                number directly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
