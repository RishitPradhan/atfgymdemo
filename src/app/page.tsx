"use client";

import { motion } from "framer-motion";
import { 
  ArrowRight, CheckCircle2, Trophy, Clock, Users, Shield, 
  Flame, Heart, Star, MapPin, Check, Dumbbell
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          {/* Radial gradient to highlight center */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.1)_0%,rgba(10,10,10,1)_70%)]"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-gray-dark border border-gray-light text-primary text-sm font-bold tracking-widest uppercase mb-6 shadow-[0_0_10px_rgba(0,255,136,0.2)]">
              Welcome to the elite
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 uppercase"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Transform Your Body <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-500 drop-shadow-[0_0_15px_rgba(0,255,136,0.5)]">
              Own Your Future
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Bhubaneswar's most advanced gym. 24/7 access, expert trainers, and a results-driven environment designed for those who demand the best.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link 
              href="/pricing" 
              className="px-8 py-4 bg-primary text-black font-bold rounded-full text-lg hover:bg-primary-hover hover:shadow-[0_0_20px_rgba(0,255,136,0.6)] transition-all flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Start Your Journey <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/contact" 
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full text-lg hover:bg-white hover:text-black transition-all w-full sm:w-auto justify-center"
            >
              Book Free Trial
            </Link>
          </motion.div>
        </div>
      </section>

      {/* TRUST / STATS SECTION */}
      <section className="py-20 bg-gray-darker relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-3xl border border-gray-light shadow-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
          {[
            { label: "Active Members", value: "1,000+", icon: Users },
            { label: "Locations", value: "5+", icon: MapPin },
            { label: "Expert Trainers", value: "20+", icon: Trophy },
            { label: "Google Rating", value: "4.7★", icon: Star },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-dark flex items-center justify-center text-primary">
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-4xl font-black text-white mb-2">{stat.value}</h3>
              <p className="text-gray-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase">Why Choose ATF Gym?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">We don't just provide equipment; we provide an ecosystem engineered for your success.</p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[
              { title: "24/7 Access", desc: "Train on your schedule, not ours. Our doors never close.", icon: Clock },
              { title: "Modern Equipment", desc: "Top-tier imported machinery to isolate every muscle group.", icon: Dumbbell }, // Replaced Dumbbell
              { title: "Certified Trainers", desc: "Expert guidance from professionals who know how to get results.", icon: Trophy },
              { title: "Clean Environment", desc: "Impeccable hygiene standards and state-of-the-art ventilation.", icon: Shield },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="bg-gray-darker p-8 rounded-2xl border border-gray-light hover:border-primary/50 transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl bg-gray-dark flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-black transition-all">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="py-24 bg-gray-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex justify-between items-end mb-12"
            {...fadeInUp}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase">Elite Programs</h2>
              <p className="text-gray-400 max-w-xl text-lg">Tailored approaches for diverse fitness goals.</p>
            </div>
            <Link href="/programs" className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors font-bold">
              View All <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Strength Training", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
              { title: "Personal Training", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop" },
              { title: "Weight Loss", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop" }
            ].map((prog, i) => (
              <motion.div 
                key={i}
                className="relative h-96 rounded-2xl overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={prog.img} alt={prog.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-2xl font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">{prog.title}</h3>
                  <div className="h-1 w-12 bg-primary mb-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <p className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 delay-75 duration-300">Discover your true potential with our specialized routines.</p>
                </div>
              </motion.div>
            ))}
          </div>
          <Link href="/programs" className="md:hidden mt-8 flex justify-center items-center gap-2 text-primary font-bold">
            View All Programs <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase">Transparent Pricing</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">No hidden fees. Just pure results.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Monthly", price: "₹1,999", period: "/month", popular: false },
              { name: "Yearly", price: "₹14,999", period: "/year", popular: true },
              { name: "Quarterly", price: "₹4,999", period: "/3 months", popular: false },
            ].map((plan, i) => (
              <motion.div 
                key={i}
                className={`relative bg-gray-darker p-8 rounded-3xl border ${plan.popular ? 'border-primary shadow-[0_0_30px_rgba(0,255,136,0.15)] scale-105 z-10' : 'border-gray-light'} flex flex-col`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-8">
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-gray-400 mb-1">{plan.period}</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-grow">
                  {['24/7 Gym Access', 'Cardio & Strength Areas', 'Locker Room Access', 'Free Wi-Fi', plan.popular ? '1 PT Session Free' : ''].filter(Boolean).map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-full font-bold transition-all ${plan.popular ? 'bg-primary text-black hover:bg-primary-hover hover:shadow-[0_0_15px_rgba(0,255,136,0.4)]' : 'bg-gray-dark text-white hover:bg-gray-light'}`}>
                  Select Plan
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STRONG CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <motion.h2 
            className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tighter"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Ready to <span className="text-primary">Transform?</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Stop waiting for tomorrow. The body you want is built today. Join the ATF Gym family and take the first step towards greatness.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link 
              href="/pricing" 
              className="inline-block px-10 py-5 bg-primary text-black font-black rounded-full text-xl hover:bg-primary-hover hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,255,136,0.3)] uppercase tracking-wider"
            >
              Join ATF Gym Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
