"use client"

import { Link } from "react-router-dom";
import { Linkedin, Instagram, Facebook, Twitter, Youtube } from "lucide-react"
import logo from "../assets/images/footer/footer-logo-img.png"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const solutions = [
    { name: "Education ERP", href: "/" },
    { name: "Courses & Learning", href: "/" },
    { name: "Freelancing", href: "/" },
    { name: "Hire Talent", href: "/" },
  ]

  const company = [
    { name: "About Us", href: "/about" },
    { name: "Community", href: "/community" },
    { name: "Events", href: "/event" },
    { name: "Contact", href: "/contact" },
  ]

  const legal = [
    { name: "Privacy Policy", href: "/" },
    { name: "Terms & Conditions", href: "/" },
  ]

  const socialLinks = [
    { icon: Linkedin, href: "https://www.linkedin.com/company/iteos", label: "LinkedIn" },
    { icon: Instagram, href: "https://www.instagram.com", label: "Instagram" },
    { icon: Facebook, href: "https://www.facebook.com", label: "Facebook" },
    { icon: Twitter, href: "https://www.twitter.com", label: "Twitter" },
    { icon: Youtube, href: "https://www.youtube.com", label: "YouTube" },
  ]

  return (
    <footer className="bg-[#1A4331] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand Section */}
          <div className="flex flex-col items-start">
            <div className="mb-6">
              <img src={logo} alt="Novelle Logo" className="h-28 w-auto object-contain" />
            </div>
            <h3
              className="text-4xl font-serif mb-6 tracking-widest"
              style={{ WebkitTextStroke: "1px white", color: "transparent" }}
            >
              NOVELLE
            </h3>
            <p className="text-white text-lg leading-relaxed font-serif max-w-xs">
              One Platform. Infinite Growth. Learn better. Build smarter. Work freely. Grow together.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xl font-serif mb-8 tracking-wider uppercase">SOLUTIONS</h4>
            <ul className="space-y-4">
              {solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white hover:opacity-80 transition duration-200 flex items-center gap-3 font-serif text-lg"
                  >
                    <span>•</span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xl font-serif mb-8 tracking-wider uppercase">COMPANY</h4>
            <ul className="space-y-4">
              {company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white hover:opacity-80 transition duration-200 flex items-center gap-3 font-serif text-lg"
                  >
                    <span>•</span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xl font-serif mb-8 tracking-wider uppercase">LEGAL</h4>
            <ul className="space-y-4">
              {legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white hover:opacity-80 transition duration-200 flex items-center gap-3 font-serif text-lg"
                  >
                    <span>•</span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links - Open in New Tab */}
        <div className="flex justify-end gap-8 mb-4">
          {socialLinks.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-white hover:opacity-70 transition duration-200"
              >
                <Icon size={24} strokeWidth={1.5} />
              </a>
            )
          })}
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <p className="text-center text-white text-lg font-serif">
            © {currentYear} Novelle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
