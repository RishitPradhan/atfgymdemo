"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const transformations = [
  {
    name: "Aarav K.",
    duration: "6 Months",
    desc: "Lost 15kg and built lean muscle through our specialized strength and conditioning program.",
    before: "/before1.png",
    after: "/after1.png"
  },
  {
    name: "Sneha P.",
    duration: "4 Months",
    desc: "Achieved her dream physique and improved core strength with personalized training and yoga.",
    before: "/before2.png",
    after: "/after2.png"
  },
  {
    name: "Rohan M.",
    duration: "8 Months",
    desc: "Transformed from a sedentary lifestyle to a powerlifting enthusiast, gaining 10kg of muscle mass.",
    before: "/before3.png",
    after: "/after3.png"
  }
];

export default function TransformationsPage() {
  return (
    <div className="pt-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase">Real <span className="text-primary">Results</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Witness the incredible transformations of our dedicated members. Hard work, expert guidance, and the right environment make everything possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-16">
          {transformations.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-darker rounded-3xl overflow-hidden border border-gray-light"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-80 md:h-full flex">
                  <div className="w-1/2 relative h-full">
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold z-10 uppercase tracking-wider">Before</div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.before} alt="Before" className="w-full h-full object-cover grayscale" />
                  </div>
                  <div className="w-1/2 relative h-full">
                    <div className="absolute top-4 right-4 bg-primary text-black px-3 py-1 rounded-full text-xs font-bold z-10 uppercase tracking-wider">After</div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.after} alt="After" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase mb-4 w-fit">
                    {item.duration}
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">{item.name}</h3>
                  <p className="text-gray-400 text-lg mb-8">{item.desc}</p>
                  <Link href="/pricing" className="inline-flex items-center gap-2 text-primary font-bold hover:text-white transition-colors">
                    Start Your Transformation <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
