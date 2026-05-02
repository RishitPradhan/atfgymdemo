"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, CheckCircle2, Trophy, Clock, Users, Shield,
  Flame, Heart, Star, MapPin, Check, Dumbbell, ChevronLeft, ChevronRight, Quote, Phone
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

const testimonials = [
  { name: "Rahul S.", role: "Elite Member", review: "Easily the best gym in Bhubaneswar. The equipment is top-notch, and the trainers actually care about your progress. The 24/7 access is a game changer for my schedule." },
  { name: "Priya M.", role: "Transformation Client", review: "I've been to many gyms, but the hygiene and community here at ATF are unmatched. The strength area is never too crowded, and the staff is extremely professional." },
  { name: "Aditya P.", role: "Elite Member", review: "Joined 6 months ago and have seen incredible results. The premium vibe pushes you to work harder. The luxury locker rooms and steam area make post-workout so relaxing." },
  { name: "Suresh K.", role: "PT Client", review: "From the first day, the energy in this place has been infectious. The classes are brutal but rewarding, and the trainers push you to be your absolute best." },
  { name: "Ananya D.", role: "Elite Member", review: "A true sanctuary for fitness enthusiasts. The massage and steam rooms make the grueling workouts totally worth it. Simply a world-class facility." }
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Check if video is already loaded from browser cache before React hydrated
    if (videoRef.current && videoRef.current.readyState >= 3) {
      setIsVideoLoaded(true);
    }

    // Fallback: forcefully remove loading screen after 2.5 seconds to prevent getting stuck
    const fallbackTimer = setTimeout(() => {
      setIsVideoLoaded(true);
    }, 2500);

    return () => clearTimeout(fallbackTimer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="flex flex-col w-full">
      <AnimatePresence>
        {!isVideoLoaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="relative w-24 h-24"
            >
              <Image 
                src="/logo.png" 
                alt="Loading..." 
                fill 
                className="object-contain drop-shadow-[0_0_20px_rgba(0,255,136,0.3)]"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] pt-24 md:pt-40 pb-16 md:pb-32 flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black">
          {/* Main background video */}
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline 
            onLoadedData={() => setIsVideoLoaded(true)}
            onCanPlayThrough={() => setIsVideoLoaded(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          >
            <source src="/backgroundvideo.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-4 md:mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="h-[2px] w-12 bg-primary"></div>
                <span className="text-primary font-bold uppercase tracking-widest text-sm">Welcome to ATF</span>
              </motion.div>
              
              <motion.h1 
                className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase text-white leading-[1.1] mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Forge Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-500">
                  Legacy
                </span>
              </motion.h1>

              <motion.p 
                className="text-lg md:text-xl text-gray-300 mb-10 font-light max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Step into Bhubaneswar's premier fitness destination. Experience elite equipment, world-class coaching, and a community dedicated to excellence. Your transformation starts right here.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Link 
                  href="/contact" 
                  className="px-8 py-4 bg-primary text-black font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2"
                >
                  Start Your Journey <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  href="/programs" 
                  className="px-8 py-4 border border-gray-600 text-white font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
                >
                  Explore Programs
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats section removed as requested */}

      {/* WHY CHOOSE US */}
      <section className="py-16 md:py-32 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              className="flex flex-col justify-center"
              {...fadeInUp}
            >
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">The ATF <br /><span className="text-primary drop-shadow-[0_0_15px_rgba(0,255,136,0.3)]">Difference</span></h2>
              <p className="text-gray-400 max-w-md text-lg font-light leading-relaxed mb-8">We don't just provide equipment; we provide an ecosystem engineered for your success. Our premium facilities are designed for those who demand excellence in every workout.</p>
              <div className="h-[1px] w-full bg-gradient-to-r from-primary/50 to-transparent"></div>
            </motion.div>

            <motion.div
              className="flex flex-col"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {[
                { num: "01", title: "24/7 Unlimited Access", desc: "Train on your schedule, not ours. Our doors never close, giving you complete freedom." },
                { num: "02", title: "Elite Equipment", desc: "Top-tier imported machinery handpicked to isolate and target every muscle group perfectly." },
                { num: "03", title: "Expert Coaching", desc: "Professional guidance from certified trainers dedicated to pushing your limits safely." },
                { num: "04", title: "Immaculate Space", desc: "Uncompromising hygiene standards, premium ventilation, and luxury changing facilities." },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="py-8 border-t border-white/10 flex gap-6 group cursor-pointer"
                >
                  <div className="text-4xl font-black text-primary/50 group-hover:text-primary transition-colors duration-500 drop-shadow-[0_0_10px_rgba(0,255,136,0.2)]">{feature.num}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide group-hover:text-primary transition-all duration-500 group-hover:translate-x-2">{feature.title}</h3>
                    <p className="text-gray-400 font-light leading-relaxed group-hover:translate-x-2 transition-transform duration-500 delay-75">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
              <div className="border-t border-white/10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AMENITIES SECTION */}
      <section className="py-16 md:py-32 bg-gray-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8"
            {...fadeInUp}
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tight">Premium <span className="text-primary drop-shadow-[0_0_15px_rgba(0,255,136,0.3)]">Facilities</span></h2>
              <p className="text-gray-400 max-w-2xl text-lg font-light">Experience the highest standard of fitness amenities designed to elevate your training and recovery.</p>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
            {[
              { title: "Our ATF Studio", desc: "Zumba, Pilates, Yoga, MMA, kickboxing, ice bath, rooftop turf, basketball, football, jacuzzi & sports arena." },
              { title: "Zumba & Yoga Classes", desc: "Multiple classes available to easily fit your routine, led by experienced instructors in a dynamic environment." },
              { title: "Changing Rooms", desc: "Separate facilities for men and women ensuring privacy, complete with hairdryers and geysers." },
              { title: "Secure Lockers", desc: "Store your belongings securely while you work out, offering complete peace of mind and convenience." },
              { title: "Massage Room", desc: "Rejuvenate your muscles post-workout. Skilled therapists provide soothing treatments to aid recovery." },
              { title: "Premium Sauna", desc: "Indulge in detoxifying benefits, promoting relaxation, stress relief, and improved circulation." },
              { title: "Free WiFi", desc: "Stay connected throughout our facilities. Stream music, track progress, or stay in touch effortlessly." },
              { title: "Free ATF App", desc: "Access class schedules, workout plans, and exclusive offers. Take your fitness journey wherever you go." },
              { title: "Motivated Environment", desc: "A supportive, energizing atmosphere where a community-driven approach makes every workout empowering." }
            ].map((amenity, i) => (
              <motion.div 
                key={i} 
                className="border-l-2 border-primary/30 pl-6 py-2 hover:border-primary hover:bg-gradient-to-r hover:from-primary/5 hover:to-transparent rounded-r-xl transition-all duration-300 group hover:pl-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide group-hover:text-primary transition-colors">{amenity.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed">{amenity.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="py-16 md:py-24 bg-gray-darker">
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

      {/* TESTIMONIALS SECTION */}
      <section className="py-16 md:py-32 bg-background relative overflow-hidden">
        {/* Subtle Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tight">Real <span className="text-primary drop-shadow-[0_0_15px_rgba(0,255,136,0.3)]">Transformations</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">Don't just take our word for it. Hear what our elite members have to say.</p>
          </motion.div>
          
          <div className="max-w-7xl mx-auto relative px-12 md:px-16">
            {/* Carousel Navigation Buttons */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-gray-dark border border-white/10 text-white hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 z-20 shadow-xl"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-gray-dark border border-white/10 text-white hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 z-20 shadow-xl"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Testimonial Cards */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                  {[
                    testimonials[currentTestimonial],
                    testimonials[(currentTestimonial + 1) % testimonials.length],
                    testimonials[(currentTestimonial + 2) % testimonials.length]
                  ].map((t, idx) => (
                    <div 
                      key={`${currentTestimonial}-${idx}`}
                      className={`bg-black/40 backdrop-blur-sm p-8 rounded-xl border-t-2 border-primary/30 text-center flex-col items-center shadow-2xl relative ${idx > 0 ? 'hidden md:flex' : 'flex'}`}
                    >
                      <Quote className="absolute top-4 left-4 w-8 h-8 text-primary/10 rotate-180" />
                      <Quote className="absolute bottom-4 right-4 w-8 h-8 text-primary/10" />

                      <div className="flex gap-1 text-primary mb-6 drop-shadow-[0_0_8px_rgba(0,255,136,0.4)]">
                        {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                      </div>
                      
                      <p className="text-base text-gray-300 font-light leading-relaxed italic mb-8 flex-grow">
                        "{t.review}"
                      </p>
                      
                      <div className="flex flex-col items-center mt-auto">
                        <div className="w-12 h-12 bg-gray-darker rounded-full flex items-center justify-center font-bold text-xl text-white border border-primary mb-3 shadow-[0_0_10px_rgba(0,255,136,0.2)]">
                          {t.name.charAt(0)}
                        </div>
                        <h4 className="font-bold text-white text-sm tracking-wide uppercase">{t.name}</h4>
                        <p className="text-xs text-primary font-medium tracking-widest uppercase">{t.role}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-3 mt-10">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`h-1.5 transition-all duration-300 rounded-full ${
                    currentTestimonial === idx ? "w-8 bg-primary shadow-[0_0_10px_rgba(0,255,136,0.6)]" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION REMOVED */}

      {/* STRONG CTA */}
      <section className="py-24 md:py-32 bg-black relative overflow-hidden border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="h-[2px] w-12 bg-primary"></div>
                <span className="text-primary font-bold uppercase tracking-widest text-sm">Your Next Step</span>
              </motion.div>
              
              <motion.h2 
                className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight uppercase text-white leading-[1.1] mb-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Ready To <br />
                <span className="text-primary drop-shadow-[0_0_15px_rgba(0,255,136,0.2)]">
                  Transform?
                </span>
              </motion.h2>

              <motion.p 
                className="text-lg md:text-xl text-gray-400 mb-10 font-light max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Stop waiting for tomorrow. The body you want is built today. Join the elite ATF Gym community and take the first step towards greatness.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Link 
                  href="/contact" 
                  className="px-8 py-4 bg-primary text-black font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors inline-flex items-center justify-center gap-2 w-fit"
                >
                  Join ATF Gym Now <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>

            {/* Right Side Image */}
            <motion.div 
              className="hidden lg:block relative h-[450px] rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(0,255,136,0.1)]"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym athlete training" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[0.3]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="py-16 md:py-24 bg-gray-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase">Find Us</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Visit Bhubaneswar's most premium fitness facility.</p>
          </motion.div>
          
          <div className="flex flex-col lg:flex-row gap-8 bg-background border border-gray-light rounded-3xl overflow-hidden p-2 lg:p-4">
            <div className="w-full lg:w-2/3 h-[400px] rounded-2xl overflow-hidden bg-gray-dark">
              <iframe 
                src="https://maps.google.com/maps?q=All+Time+Fitness,+Jagmohan+Nagar,+Bhubaneswar&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full object-cover"
              ></iframe>
            </div>
            <div className="w-full lg:w-1/3 flex flex-col justify-center p-8">
              <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider text-primary">All Time Fitness</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Address</h4>
                    <p className="text-gray-400">1068, ITER College Rd, Jagmohan Nagar<br />Bhubaneswar, Odisha 751019, India</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Hours</h4>
                    <p className="text-gray-400">Monday - Sunday<br />6:00 AM - 12:00 AM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Contact</h4>
                    <p className="text-gray-400">+91 99371 23411<br />info@atfgym.com</p>
                  </div>
                </div>
              </div>
              
              <Link href="https://maps.google.com/maps?q=1068,+ITER+College+Rd,+Jagmohan+Nagar,+Bhubaneswar,+Odisha+751019,+India" target="_blank" className="mt-8 px-6 py-3 bg-white/5 border border-gray-light text-white text-center font-bold rounded-full hover:bg-white hover:text-black transition-colors w-full">
                Get Directions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
