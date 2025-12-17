import React from 'react';
import { Check, Clock, TrendingUp, Award } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <FadeIn>
              <h2 className="text-4xl font-heading font-extrabold mb-8">Why F&B Brands Trust VEXTRO.</h2>
              
              <div className="space-y-8">
                {[
                  {
                    title: "Premium Content Quality",
                    desc: "Cinema-grade visuals that match the premium experience of your venue.",
                    icon: Award
                  },
                  {
                    title: "Real Customer Growth",
                    desc: "We focus on local followers who actually walk through your doors.",
                    icon: TrendingUp
                  },
                  {
                    title: "Fast Onboarding",
                    desc: "Launch your new strategy in as little as 7 days. No lengthy setups.",
                    icon: Clock
                  },
                  {
                    title: "Performance Focused",
                    desc: "Weekly reports and transparent KPIs. You always know your ROI.",
                    icon: Check
                  }
                ].map((item, idx) => (
                  <FadeIn key={idx} delay={idx * 100}>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 mt-1">
                         <div className="w-8 h-8 flex items-center justify-center bg-black text-white rounded-none">
                            <item.icon size={16} />
                         </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-heading font-bold mb-1">{item.title}</h3>
                        <p className="font-body text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>
          </div>
          
          <div className="order-1 lg:order-2 relative">
             <FadeIn delay={200}>
               <div className="relative h-[600px] w-full bg-white p-4 shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500 border border-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop" 
                    alt="Content Creation in action" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute bottom-8 right-8 bg-vextro-yellow px-6 py-4 font-heading font-bold text-black shadow-lg">
                    100% Focus on F&B
                  </div>
               </div>
             </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};