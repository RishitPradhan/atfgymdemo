"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const { scrollY } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Trainers", href: "/trainers" },
    { name: "Transformations", href: "/transformations" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/95 backdrop-blur-md border-b border-gray-darker" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-center h-20 w-full">
          {/* Logo (Left) */}
          <Link 
            href="/" 
            className={`absolute left-4 sm:left-6 lg:left-8 flex items-center transition-opacity duration-300 ${
              isHome && !isScrolled ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <div className="w-[50px] h-[50px] relative">
              <Image 
                src="/logo.png" 
                alt="ATF Gym Logo" 
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Centered Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-bold uppercase tracking-wider text-gray-300 hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA (Right) */}
          <div className="absolute right-4 sm:right-6 lg:right-8 hidden lg:block">
            <Link
              href="/contact"
              className="bg-primary text-black px-6 py-2 rounded-full font-bold uppercase tracking-wider hover:bg-primary-hover transition-all hover:shadow-[0_0_15px_rgba(0,255,136,0.4)] inline-block"
            >
              Join Now
            </Link>
          </div>

          {/* Mobile Menu Button (Right) */}
          <button
            className="absolute right-4 sm:right-6 lg:right-8 lg:hidden text-white hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden absolute top-20 left-0 w-full bg-black/95 backdrop-blur-xl border-t border-gray-darker shadow-xl overflow-hidden"
          >
            <div className="flex flex-col px-6 py-8 space-y-6 h-full">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-black uppercase tracking-widest text-white hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 mt-auto mb-32">
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-primary text-black px-8 py-4 rounded-full font-bold uppercase tracking-wider text-center block hover:bg-primary-hover transition-colors"
                >
                  Join ATF Gym Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
