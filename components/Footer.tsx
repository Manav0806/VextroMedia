import React from 'react';
import { Button } from './ui/Button';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-white">
      {/* Final CTA */}
      <div className="border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-6">Ready to Grow Your Brand?</h2>
          <p className="font-body text-gray-600 mb-10 text-lg">
            Stop losing customers to your competition. Let's build the presence your menu deserves.
          </p>
          <Button className="text-lg px-10 py-4">Book Your Free Call</Button>
          <p className="mt-6 text-sm font-body text-gray-400">No commitment required. Free 30-min strategy audit.</p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-black text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <a href="#" className="text-2xl font-heading font-extrabold tracking-tighter block mb-6">
                VEXTRO<span className="text-vextro-yellow">.</span>
              </a>
              <p className="font-body text-gray-400 max-w-sm mb-6">
                The premium social media agency for forward-thinking F&B brands. Creating the vibe your audience can’t ignore.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-vextro-yellow hover:text-black hover:border-vextro-yellow transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-vextro-yellow hover:text-black hover:border-vextro-yellow transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-vextro-yellow hover:text-black hover:border-vextro-yellow transition-all">
                  <Twitter size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-6 text-lg">Company</h4>
              <ul className="space-y-3 font-body text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#results" className="hover:text-white transition-colors">Results</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold mb-6 text-lg">Legal</h4>
              <ul className="space-y-3 font-body text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-body text-gray-500">
            <p>&copy; {new Date().getFullYear()} VEXTRO Media. All rights reserved.</p>
            <p>Designed for Excellence.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};