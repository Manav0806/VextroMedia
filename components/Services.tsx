import React from 'react';
import { ServiceItem } from '../types';
import { Camera, BarChart3, Instagram, Users } from 'lucide-react';
import { FadeIn } from './ui/FadeIn';

const services: ServiceItem[] = [
  {
    title: "Instagram Management",
    description: "Full-service account handling. We post, engage, and manage your community so you can focus on running your business.",
    icon: Instagram
  },
  {
    title: "High-Impact Reels",
    description: "Viral-ready short-form content designed to capture attention and showcase your ambiance and menu.",
    icon: Camera
  },
  {
    title: "Growth Strategy",
    description: "Data-backed campaigns and offers that drive foot traffic, not just vanity metrics.",
    icon: BarChart3
  },
  {
    title: "Influencer & UGC",
    description: "We connect you with local foodies and creators to generate authentic buzz around your brand.",
    icon: Users
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:w-2/3">
          <FadeIn>
            <h2 className="text-4xl font-heading font-extrabold mb-6">What We Do.</h2>
            <p className="text-lg font-body text-gray-600">
              We don't just post pictures. We build a digital ecosystem that turns your venue into the city's hotspot.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 100} className="h-full">
              <div className="group p-8 border border-gray-200 hover:border-black transition-all duration-300 bg-white hover:shadow-2xl hover:scale-[1.03] h-full cursor-default">
                <div className="mb-6 inline-block p-3 bg-gray-50 group-hover:bg-vextro-yellow transition-colors duration-300 rounded-full">
                  <service.icon className="w-6 h-6 text-black transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{service.title}</h3>
                <p className="font-body text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};