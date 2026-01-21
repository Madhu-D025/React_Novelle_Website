// "use client"
// import { useState } from "react"
// import { NavLink, Link } from "react-router-dom"
// import { useJoinModal } from "../context/ModalContext";
// import logo1 from "../assets/images/header/Header-img.png"

// const navigationItems = [
//   { name: "Home", href: "/" },
//   { name: "About", href: "/about" },
//   {
//     name: "Services",
//     href: "/services",
//     children: [
//       { name: "School ERP", href: "/services" },
//       { name: "Job Portal", href: "/jobportal" },
//       { name: "Learning Application", href: "/learningapplication" },
//     ],
//   },
//   { name: "Community", href: "/community" },
//   { name: "Event", href: "/event" },
//   { name: "Contact", href: "/contact" },
// ]

// const Header = () => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
//   const [openMenus, setOpenMenus] = useState({})

//   const closeMobileMenu = () => {
//     setIsMobileMenuOpen(false)
//   }

//   const toggleSubMenu = (menuName) => {
//     setOpenMenus((prev) => ({
//       ...prev,
//       [menuName]: !prev[menuName],
//     }))
//   }

//   const { openJoinModal } = useJoinModal();

//   return (
//     <header className="sticky font-serif top-0 z-50 bg-white border-b border-gray-100">
//       <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
//         <div className="flex items-center justify-between h-24">

//           {/* Logo */}
//           <div className="flex-shrink-0">
//             <Link to="/" className="focus:outline-none">
//               <img
//                 src={logo1 || "/placeholder.svg"}
//                 alt="Company Logo"
//                 className="h-20 w-auto object-contain"
//               />
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center justify-center flex-1">
//             <ul className="flex items-center gap-10 lg:gap-14">
//               {navigationItems.map((item) => (
//                 <li key={item.name} className="relative group">
//                   <NavLink
//                     to={item.href}
//                     end={!item.children}
//                     className={({ isActive }) =>
//                       `relative font-serif text-[1.15rem] transition-colors duration-200 pb-1 ${isActive
//                         ? "text-[#1a4331] font-medium"
//                         : "text-[#9ca3af] hover:text-gray-600"
//                       }`
//                     }
//                   >
//                     {({ isActive }) => (
//                       <>
//                         {item.name}
//                         <span
//                           className={`absolute -bottom-1 left-0 h-[2px] bg-[#1a4331] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
//                             }`}
//                         />
//                       </>
//                     )}
//                   </NavLink>

//                   {/* Desktop Dropdown */}
//                   {item.children && (
//                     <ul className="absolute left-0 top-full mt-2 w-56 bg-white shadow-lg rounded-md border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20">
//                       {item.children.map((child) => (
//                         <li key={child.name}>
//                           <NavLink
//                             to={child.href}
//                             className={({ isActive }) =>
//                               `block px-4 py-2 text-sm transition-colors ${isActive
//                                 ? "bg-green-50 text-[#1a4331]"
//                                 : "text-gray-700 hover:bg-gray-100"
//                               }`
//                             }
//                           >
//                             {child.name}
//                           </NavLink>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           {/* Desktop Buttons */}
//           <div className="hidden md:flex items-center gap-6">
//             <Link
//               to="/" onClick={openJoinModal}
//               className="px-8 py-2.5 text-[#9ca3af] font-serif text-lg border border-gray-300 rounded-sm hover:bg-gray-50 transition-colors duration-200"
//             >
//               Sign In
//             </Link>
//             <Link
//               to="/" onClick={openJoinModal}
//               className="px-8 py-2.5 bg-[#1a4331] text-white font-serif text-lg rounded-sm hover:bg-[#143527] transition-colors duration-200"
//             >
//               Get Started
//             </Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               className="flex items-center justify-center w-10 h-10 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMobileMenuOpen && (
//           <div className="md:hidden border-t border-gray-100 bg-white pb-6">
//             <div className="px-2 pt-2 pb-3 space-y-2">
//               {navigationItems.map((item) => (
//                 <div key={item.name}>
//                   <div className="flex items-center justify-between">
//                     <NavLink
//                       to={item.href}
//                       end={!item.children}
//                       onClick={closeMobileMenu}
//                       className={({ isActive }) =>
//                         `block px-3 py-3 rounded-md text-base font-serif transition-colors ${isActive
//                           ? "bg-green-50 text-[#1a4331]"
//                           : "text-gray-600 hover:bg-gray-50"
//                         }`
//                       }
//                     >
//                       {item.name}
//                     </NavLink>

//                     {item.children && (
//                       <button
//                         onClick={() => toggleSubMenu(item.name)}
//                         className="px-3 text-gray-600"
//                       >
//                         {openMenus[item.name] ? "▲" : "▼"}
//                       </button>
//                     )}
//                   </div>

//                   {item.children && openMenus[item.name] && (
//                     <ul className="ml-4 mt-1 space-y-1">
//                       {item.children.map((child) => (
//                         <li key={child.name}>
//                           <NavLink
//                             to={child.href}
//                             onClick={closeMobileMenu}
//                             className={({ isActive }) =>
//                               `block px-3 py-2 rounded-md text-sm transition-colors ${isActive
//                                 ? "bg-green-50 text-[#1a4331]"
//                                 : "text-gray-600 hover:bg-gray-50"
//                               }`
//                             }
//                           >
//                             {child.name}
//                           </NavLink>
//                         </li>
//                       ))}
//                     </ul>
//                   )}
//                 </div>
//               ))}

//               <div className="pt-4 px-2 space-y-3">
//                 <Link
//                   to="/signin"
//                   onClick={closeMobileMenu}
//                   className="block w-full py-3 text-center text-[#9ca3af] font-serif border border-gray-300 rounded hover:bg-gray-50 transition-colors"
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/get-started"
//                   onClick={closeMobileMenu}
//                   className="block w-full py-3 text-center bg-[#1a4331] text-white font-serif rounded hover:bg-[#143527] transition-colors"
//                 >
//                   Get Started
//                 </Link>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   )
// }

// export default Header

"use client"
import { useState } from "react"
import { NavLink, Link } from "react-router-dom"
import { useJoinModal } from "../context/ModalContext"
import logo1 from "../assets/images/header/Header-img.png"

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Services",
    href: "/services",
    children: [
      { name: "School ERP", href: "/services" },
      { name: "Job Portal", href: "/jobportal" },
      { name: "Learning Application", href: "/learningapplication" },
    ],
  },
  { name: "Community", href: "/community" },
  { name: "Event", href: "/event" },
  { name: "Contact", href: "/contact" },
]

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openMenus, setOpenMenus] = useState({})
  const { openJoinModal } = useJoinModal()

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  const toggleSubMenu = (menuName) => {
    setOpenMenus((prev) => ({ ...prev, [menuName]: !prev[menuName] }))
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 font-serif">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 sm:h-24">

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="focus:outline-none">
              <img
                src={logo1}
                alt="Company Logo"
                className="h-14 sm:h-16 md:h-20 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex flex-1 justify-center">
            <ul className="flex items-center gap-8 lg:gap-14">
              {navigationItems.map((item) => (
                <li key={item.name} className="relative group">
                  <NavLink
                    to={item.href}
                    end={!item.children}
                    className={({ isActive }) =>
                      `relative text-[1.05rem] lg:text-[1.15rem] pb-1 transition-colors ${
                        isActive
                          ? "text-[#1a4331] font-medium"
                          : "text-[#9ca3af] hover:text-gray-600"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.name}
                        <span
                          className={`absolute -bottom-1 left-0 h-[2px] bg-[#1a4331] transition-all duration-300 ${
                            isActive ? "w-full" : "w-0 group-hover:w-full"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>

                  {/* Desktop Dropdown */}
                  {item.children && (
                    <ul className="absolute left-0 top-full mt-2 w-56 bg-white shadow-lg rounded-md border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20">
                      {item.children.map((child) => (
                        <li key={child.name}>
                          <NavLink
                            to={child.href}
                            className={({ isActive }) =>
                              `block px-4 py-2 text-sm transition-colors ${
                                isActive
                                  ? "bg-green-50 text-[#1a4331]"
                                  : "text-gray-700 hover:bg-gray-100"
                              }`
                            }
                          >
                            {child.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <Link
              to="/"
              onClick={openJoinModal}
              className="px-6 lg:px-8 py-2.5 text-[#9ca3af] text-base lg:text-lg border border-gray-300 rounded-sm hover:bg-gray-50 transition"
            >
              Sign In
            </Link>
            <Link
              to="/"
              onClick={openJoinModal}
              className="px-6 lg:px-8 py-2.5 bg-[#1a4331] text-white text-base lg:text-lg rounded-sm hover:bg-[#143527] transition"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              className="flex items-center justify-center w-10 h-10 rounded-md text-gray-700 hover:bg-gray-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={
                    isMobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-4 space-y-2">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.href}
                      end={!item.children}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        `block py-3 text-base rounded-md ${
                          isActive
                            ? "bg-green-50 text-[#1a4331]"
                            : "text-gray-600 hover:bg-gray-50"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>

                    {item.children && (
                      <button
                        onClick={() => toggleSubMenu(item.name)}
                        className="px-3 text-gray-600"
                      >
                        {openMenus[item.name] ? "▲" : "▼"}
                      </button>
                    )}
                  </div>

                  {item.children && openMenus[item.name] && (
                    <ul className="ml-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <li key={child.name}>
                          <NavLink
                            to={child.href}
                            onClick={closeMobileMenu}
                            className={({ isActive }) =>
                              `block py-2 text-sm rounded-md ${
                                isActive
                                  ? "bg-green-50 text-[#1a4331]"
                                  : "text-gray-600 hover:bg-gray-50"
                              }`
                            }
                          >
                            {child.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              <div className="pt-4 space-y-3">
                <Link
                  to="/signin"
                  onClick={closeMobileMenu}
                  className="block w-full py-3 text-center text-[#9ca3af] border border-gray-300 rounded hover:bg-gray-50"
                >
                  Sign In
                </Link>
                <Link
                  to="/get-started"
                  onClick={closeMobileMenu}
                  className="block w-full py-3 text-center bg-[#1a4331] text-white rounded hover:bg-[#143527]"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

