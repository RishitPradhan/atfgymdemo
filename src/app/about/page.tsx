"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Target, Award } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gray-darker overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase">Our <span className="text-primary">Story</span></h1>
            <p className="text-xl text-gray-300">
              Founded with a singular vision: to redefine fitness in Bhubaneswar by combining state-of-the-art equipment with world-class coaching in a premium environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Know the Owner */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase">Know the <span className="text-primary">Owner</span></h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl overflow-hidden border-2 border-primary/20 shadow-[0_0_30px_rgba(0,255,136,0.1)] aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/owner.jpg" alt="Bijan Barik - Owner of ATF Gym" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-3xl font-bold text-white mb-1">Bijan Barik</h3>
                  <p className="text-primary font-bold uppercase tracking-wider text-sm">Founder & CEO</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-xl text-white font-medium italic mb-8 border-l-4 border-primary pl-6 py-2">
                "Fitness is not just about physical training; it is a way of life."
              </p>
              
              <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
                <p>
                  With a background in software engineering, Bijan took the fitness world by storm as an entrepreneur and fitness influencer. Inspired by the premium gyms he experienced in Dubai, he founded All Time Fitness (ATF) to bring a world-class fitness ecosystem to Odisha.
                </p>
                <p>
                  Bijan's vision goes beyond conventional gyms. He built ATF with unique offerings like segregated workout zones, 24/7 accessibility, and a comprehensive mix of CrossFit, MMA, Pilates, and yoga. His goal was always to provide a one-stop solution for health and wellness.
                </p>
                <p>
                  His journey is a testament to resilience. Even after a significant fire incident at the Jagamara branch, Bijan turned adversity into an opportunity, rebuilding stronger to exceed all expectations. 
                </p>
                <p>
                  Beyond ATF, Bijan actively promotes kickboxing across Odisha and is collaborating with the government to provide elite gym facilities for athletes near Kalinga Stadium. He continues to inspire the community to approach fitness not as a hobby, but as an essential lifestyle.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8 order-last md:order-first"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Target className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-white uppercase">Our Mission</h2>
                </div>
                <p className="text-gray-400 text-lg leading-relaxed">
                  To empower individuals to achieve their absolute physical and mental peak by providing the best environment, tools, and guidance possible. We believe fitness is not a hobby, but a lifestyle.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Award className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold text-white uppercase">The ATF Standard</h2>
                </div>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  We don't compromise. From the cleanliness of our locker rooms to the quality of our Olympic barbells, every detail is meticulously maintained.
                </p>
                <ul className="space-y-3">
                  {['Imported Bio-mechanically correct equipment', 'Rigorous trainer certification process', 'Climate-controlled workout zones', 'Premium hygiene protocols'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden border border-gray-light order-first md:order-last"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/gymint.png" alt="Gym Interior" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
