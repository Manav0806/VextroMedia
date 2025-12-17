import React from 'react';
import { FadeIn } from './ui/FadeIn';
import { Button } from './ui/Button';
import { Gift, Calendar, Video } from 'lucide-react';

export const Proof: React.FC = () => {
  return (
    <section id="results" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-vextro-yellow/10 -skew-x-12 transform translate-x-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <FadeIn>
            <h2 className="text-4xl lg:text-5xl font-heading font-extrabold mb-6 leading-tight">
              We Prove Our Value <br/>
              <span className="text-black inline-block border-b-8 border-vextro-yellow/50">Before You Pay.</span>
            </h2>
            <p className="text-lg font-body text-gray-600 mb-8">
              We know choosing an agency is a big decision. That's why we don't ask for blind trust. 
              Let us show you exactly what we can do for your business—completely on the house.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-black text-vextro-yellow rounded-none">
                  <Calendar size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold mb-1">Custom 30-Day Growth Plan</h3>
                  <p className="font-body text-gray-600">A tailored roadmap showing exactly how we'll grow your followers and foot traffic over the next month.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-vextro-yellow text-black rounded-none">
                  <Video size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-bold mb-1">1 Free High-Impact Reel</h3>
                  <p className="font-body text-gray-600">We'll shoot (or edit) and deliver one premium reel to demonstrate our quality and style.</p>
                </div>
              </div>
            </div>

            <Button onClick={() => window.location.href='#contact'}>Claim Your Free Plan</Button>
          </FadeIn>

          <FadeIn delay={200} className="relative">
             <div className="bg-gray-50 p-8 border border-gray-200 shadow-2xl relative">
                <div className="absolute -top-4 -left-4 bg-vextro-yellow text-black font-heading font-bold px-4 py-2 uppercase tracking-widest text-sm">
                  Limited Offer
                </div>
                <div className="aspect-video bg-gray-200 w-full mb-6 flex items-center justify-center overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=1000&auto=format&fit=crop" alt="Reel Preview" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="space-y-4">
                    <div className="h-4 bg-gray-200 w-3/4"></div>
                    <div className="h-4 bg-gray-200 w-1/2"></div>
                    <div className="h-4 bg-gray-200 w-full"></div>
                </div>
             </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};