import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, TrendingUp, Users, CheckCircle } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        <FadeIn className="relative z-10" delay={0}>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-50 border border-gray-200 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-vextro-yellow"></span>
            <span className="text-xs font-heading font-bold uppercase tracking-wider text-gray-600">The #1 F&B Growth Agency</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-heading font-extrabold leading-[1.1] mb-6 tracking-tight">
            Creating the vibe your audience <span className="relative inline-block">can’t ignore<span className="absolute bottom-2 left-0 w-full h-3 bg-vextro-yellow/30 -z-10 transform -rotate-1"></span></span>.
          </h1>
          
          <p className="text-xl font-body text-gray-600 mb-8 max-w-lg leading-relaxed">
            Specialized Instagram growth for cafés, restaurants, and lounges. We turn passive scrollers into loyal patrons.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button onClick={() => window.location.href='#contact'}>
              Book Your Free Strategy Call
            </Button>
            <button className="flex items-center justify-center px-6 py-3 text-sm font-heading font-bold hover:text-vextro-yellow transition-colors gap-2 group">
              View Our Process <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>

          <div className="flex items-center gap-8 text-sm font-heading font-bold text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-vextro-yellow" />
              <span>Results Guaranteed</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-vextro-yellow" />
              <span>No Long Contracts</span>
            </div>
          </div>
        </FadeIn>

        <FadeIn className="relative" delay={200}>
          {/* Abstract geometric composition serving as the visual */}
          <div className="relative aspect-square md:aspect-[4/3] bg-gray-100 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1000&auto=format&fit=crop" 
              alt="Aesthetic cafe vibe" 
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            />
            
            {/* Floating stats card 1 */}
            <div className="absolute top-10 right-[-20px] md:right-10 bg-white p-4 shadow-xl border border-gray-100 max-w-[200px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-black text-white rounded-full">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-heading font-bold uppercase">Reach Growth</p>
                  <p className="text-lg font-heading font-extrabold">+124%</p>
                </div>
              </div>
            </div>

             {/* Floating stats card 2 */}
             <div className="absolute bottom-10 left-[-10px] md:left-10 bg-white p-4 shadow-xl border border-gray-100 max-w-[200px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-vextro-yellow text-black rounded-full">
                  <Users size={16} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-heading font-bold uppercase">New Followers</p>
                  <p className="text-lg font-heading font-extrabold">2.5k / mo</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative element */}
          <div className="absolute -z-10 top-[-20px] right-[-20px] w-full h-full border-2 border-gray-200"></div>
        </FadeIn>
      </div>
    </section>
  );
};