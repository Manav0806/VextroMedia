import React from 'react';
import { ProcessStep } from '../types';
import { FadeIn } from './ui/FadeIn';

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Strategy Call",
    description: "We audit your current presence and define clear goals for growth and revenue."
  },
  {
    number: "02",
    title: "Content & System Setup",
    description: "Our team plans the shoot, creates the assets, and sets up the posting schedule."
  },
  {
    number: "03",
    title: "Growth & Reporting",
    description: "We launch the campaigns, engage with the community, and send you weekly ROI reports."
  }
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="mb-16 border-b border-white/20 pb-8 flex flex-col md:flex-row justify-between items-end gap-4">
            <h2 className="text-4xl font-heading font-extrabold">The Process.</h2>
            <p className="font-body text-gray-400 max-w-md text-right">Simple, transparent, and designed for speed.</p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-white/20 z-0"></div>

          {steps.map((step, index) => (
            <FadeIn key={index} delay={index * 200} className="relative z-10 h-full">
              <div className="group h-full">
                <div className="w-24 h-24 bg-black border border-white/20 flex items-center justify-center text-3xl font-heading font-extrabold mb-8 group-hover:border-vextro-yellow group-hover:text-vextro-yellow transition-colors duration-300">
                  {step.number}
                </div>
                <h3 className="text-2xl font-heading font-bold mb-4">{step.title}</h3>
                <p className="font-body text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};