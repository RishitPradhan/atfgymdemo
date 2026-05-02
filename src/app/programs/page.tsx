"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const programs = [
  {
    title: "Strength & Conditioning",
    desc: "Build raw power and functional strength using our elite free weights and specialized Olympic lifting platforms.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Personal Training",
    desc: "1-on-1 coaching with certified experts to fast-track your results with personalized nutrition and workout plans.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Weight Loss Transformation",
    desc: "High-intensity cardio and targeted fat-loss regimens designed to shred fat while maintaining muscle mass.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Zumba & Aerobics",
    desc: "High-energy group classes that make burning calories fun. Perfect for improving cardiovascular endurance.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Yoga & Flexibility",
    desc: "Enhance your mobility, reduce stress, and improve core strength with our expert-led yoga sessions.",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "HIIT Bootcamps",
    desc: "Push your limits in our High-Intensity Interval Training bootcamps designed for maximum calorie burn.",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop"
  }
];

export default function ProgramsPage() {
  return (
    <div className="pt-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase">Our <span className="text-primary">Programs</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From heavy lifting to holistic healing, we offer specialized programs tailored to forge the best version of you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-darker rounded-3xl overflow-hidden border border-gray-light group hover:border-primary/50 transition-colors"
            >
              <div className="h-64 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={prog.image} alt={prog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">{prog.title}</h3>
                <p className="text-gray-400 mb-6">{prog.desc}</p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-primary font-bold hover:text-white transition-colors">
                  Join Program <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
