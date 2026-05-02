"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="pt-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase">Membership <span className="text-primary">Plans</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Invest in yourself. Choose a plan that fits your goals and get access to the best fitness facility in Bhubaneswar.
          </p>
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
                  {['24/7 Gym Access', 'Cardio & Strength Areas', 'Locker Room Access', 'Free Wi-Fi', 'Group Classes', plan.popular ? '1 PT Session Free' : '', plan.popular ? 'Diet Consultation' : ''].filter(Boolean).map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-full font-bold transition-all ${plan.popular ? 'bg-primary text-black hover:bg-primary-hover hover:shadow-[0_0_15px_rgba(0,255,136,0.4)]' : 'bg-gray-dark text-white hover:bg-gray-light'}`}>
                  Join Now
                </button>
              </motion.div>
            ))}
          </div>
      </div>
    </div>
  );
}
