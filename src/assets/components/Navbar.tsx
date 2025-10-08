import React, { useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink, useLocation } from "react-router-dom";
import logo from "../img/logo.jpeg"; // Your logo

interface NavItem {
  name: string;
  path: string;
  isScroll?: boolean; // Flag to determine if it's a scroll link
}

const navItems: NavItem[] = [
  { name: "Home", path: "home", isScroll: true },
  { name: "Services", path: "services", isScroll: true },
  { name: "About", path: "about", isScroll: true },
  { name: "Apartments", path: "/apartments", isScroll: false },
  { name: "Contact", path: "contact", isScroll: true },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";

  return (
    <nav className="fixed top-0 w-full bg-gray-900 text-white shadow-custom z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <img src={logo} alt="AK Dominion Logo" className="h-10 w-10 rounded-full" />
            <span className="ml-3 text-2xl font-bold">AK Dominion</span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => {
              if (!item.isScroll) {
                return (
                  <RouterLink
                    key={item.path}
                    to={item.path}
                    className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-blue-600 hover:text-white"
                  >
                    {item.name}
                  </RouterLink>
                );
              }
              if (isHome) {
                return (
                  <ScrollLink
                    key={item.path}
                    to={item.path}
                    smooth={true}
                    duration={500}
                    className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-blue-600 hover:text-white cursor-pointer"
                    activeClass="bg-blue-700 text-white"
                  >
                    {item.name}
                  </ScrollLink>
                );
              }
              return (
                <RouterLink
                  key={item.path}
                  to={`/#${item.path}`}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-blue-600 hover:text-white"
                >
                  {item.name}
                </RouterLink>
              );
            })}
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-blue-600 focus:outline-none"
            >
              <svg
                className={`${isOpen ? "hidden" : "block"} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`${isOpen ? "block" : "hidden"} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className={`${isOpen ? "block" : "hidden"} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navItems.map((item) => {
            if (!item.isScroll) {
              return (
                <RouterLink
                  key={item.path}
                  to={item.path}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-blue-600 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </RouterLink>
              );
            }
            if (isHome) {
              return (
                <ScrollLink
                  key={item.path}
                  to={item.path}
                  smooth={true}
                  duration={500}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-blue-600 hover:text-white"
                  activeClass="bg-blue-700 text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </ScrollLink>
              );
            }
            return (
              <RouterLink
                key={item.path}
                to={`/#${item.path}`}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-blue-600 hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </RouterLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
