"use client";

import { motion } from "framer-motion";

const trainers = [
  {
    name: "Silu Barik",
    role: "Trainer",
    specialty: "",
    image: "/trainer1.jpg"
  },
  {
    name: "Satyajit Biswal",
    role: "Trainer",
    specialty: "",
    image: "/trainer2.jpg"
  },
  {
    name: "Amiya Ranjan Sethi",
    role: "Trainer",
    specialty: "",
    image: "/trainer3.jpg"
  },
  {
    name: "Bikram Das",
    role: "Trainer",
    specialty: "",
    image: "/trainer4.jpg"
  }
];

export default function TrainersPage() {
  return (
    <div className="pt-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase">Meet the <span className="text-primary">Experts</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Our certified professionals are here to push you beyond your limits and ensure you achieve the results you deserve.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden"
            >
              <div className="aspect-[3/4] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={trainer.image} alt={trainer.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-2xl font-bold text-white">{trainer.name}</h3>
                  <p className="text-primary font-medium mb-2">{trainer.role}</p>
                  <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">{trainer.specialty}</p>
                  
                  {/* Social links removed */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
