import Link from "next/link";
import { Dumbbell, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-darker border-t border-gray-light pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Dumbbell className="text-primary w-8 h-8" />
              <span className="text-2xl font-bold tracking-tighter text-white">
                ATF<span className="text-primary">GYM</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bhubaneswar's most advanced fitness destination. We provide 24/7 access, world-class equipment, and expert trainers to help you transform your body and life.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-dark flex items-center justify-center text-gray-400 hover:text-primary hover:bg-gray-light transition-all font-bold">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-dark flex items-center justify-center text-gray-400 hover:text-primary hover:bg-gray-light transition-all font-bold">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-dark flex items-center justify-center text-gray-400 hover:text-primary hover:bg-gray-light transition-all font-bold">
                TW
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-4">
              {["Home", "About Us", "Programs", "Trainers", "Pricing", "Contact"].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase().replace(" ", "-")}`} className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary opacity-0 hover:opacity-100 transition-opacity" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Our Programs</h3>
            <ul className="space-y-4">
              {["Strength Training", "Personal Training", "Weight Loss", "Zumba & Yoga", "HIIT Workouts"].map((program) => (
                <li key={program}>
                  <Link href="/programs" className="text-gray-400 hover:text-primary transition-colors text-sm">
                    {program}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">1068, ITER College Rd, Jagmohan Nagar, Bhubaneswar, Odisha 751019, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-gray-400 text-sm">+91 99371 23411</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-gray-400 text-sm">info@atfgym.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-light pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} ATF Gym. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
