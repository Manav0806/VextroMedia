import React from 'react';
import { Button } from './ui/Button';
import { FadeIn } from './ui/FadeIn';
import { Sliders, Target, ShieldCheck } from 'lucide-react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-heading font-extrabold mb-6">Tailored Investment.</h2>
            <p className="text-lg font-body text-gray-600">
              Every F&B brand is unique. We don't believe in cookie-cutter packages that don't fit your needs. 
              Your pricing is customized based on your specific venue size, content requirements, and growth goals.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Sliders,
              title: "Flexible Scope",
              desc: "From basic management to full-scale dominance, we build the plan that fits your budget."
            },
            {
              icon: Target,
              title: "Goal Oriented",
              desc: "You pay for what moves the needle. No fluff, no hidden fees, just results."
            },
            {
              icon: ShieldCheck,
              title: "Risk Free Start",
              desc: "Remember, we start with a free 30-day plan and reel before you commit to a cent."
            }
          ].map((item, index) => (
            <FadeIn key={index} delay={index * 150} className="h-full">
              <div className="bg-white p-10 border border-gray-200 hover:border-black transition-all duration-300 flex flex-col items-center text-center h-full hover:shadow-lg">
                <div className="p-4 bg-gray-50 rounded-full mb-6 text-black">
                  <item.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-4">{item.title}</h3>
                <p className="font-body text-gray-600">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={400} className="text-center mt-16">
          <div className="inline-block p-1 bg-gray-200 rounded-none">
             <div className="bg-white p-8 md:p-12 border border-gray-100 max-w-2xl">
                <h3 className="text-2xl font-heading font-bold mb-4">Get Your Custom Quote</h3>
                <p className="font-body text-gray-600 mb-8">Tell us about your business and we'll craft the perfect package for you.</p>
                <Button onClick={() => window.location.href='#contact'} fullWidth={false} className="w-full md:w-auto">
                  Request Quote
                </Button>
             </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};