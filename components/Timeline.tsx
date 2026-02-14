
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';

interface TimelineItem {
  id: number;
  date: string;
  title: string;
  description: string;
  image: string;
}

// Using the thumbnail endpoint (sz=w1000) is significantly more reliable for 
// Google Drive images as it bypasses "large file" scan warnings.
const timelineData: TimelineItem[] = [
  {
    id: 1,
    date: "January 9, 2025",
    title: "Technical Session Anchor",
    description: "Anchored the flagship technical session of the institution, managing live audience engagement, speaker flow, and stage communication. This experience strengthened real-time brand representation, structured event hosting, and high-confidence public interaction.",
    image: "https://drive.google.com/thumbnail?id=1GmO5Ni4qnpC_O5PEdhorSfsAzbmvlwy-&sz=w1000",
  },
  {
    id: 2,
    date: "August 19, 2025",
    title: "MSME Ideathon – Organizing Team",
    description: "Core member of the organizing team for the MSME Ideathon, contributing to campaign promotion, participant coordination, and on-ground execution. Played a key role in building event visibility, driving student participation, and ensuring a seamless experience.",
    image: "https://drive.google.com/thumbnail?id=1BYiMLRlO0kpJNjBKoEwiFk2lkVq3rGE5&sz=w1000",
  },
  {
    id: 3,
    date: "December 11, 2025",
    title: "NEC Participant – IIT Bombay",
    description: "Represented the institution at IIT Bombay for the National Entrepreneurship Challenge, actively participating in task-based evaluation rounds that focused on innovation, strategic thinking, and startup ecosystem exposure.",
    image: "https://drive.google.com/thumbnail?id=1q6mTbsG6Vx-gPEAOcWy9CW_IWE30c9gN&sz=w1000",
  },
  {
    id: 4,
    date: "December 12, 2025",
    title: "E-Summit Engagement – IIT Bombay",
    description: "Engaged with founders, innovators, and student entrepreneurs during E-Summit, gaining deep exposure to real-world brand building, networking environments, and high-impact idea exchange.",
    image: "https://drive.google.com/thumbnail?id=154aOskJ6xshszXZfWfYUGF4ZiFwOLTQ3&sz=w1000",
  },
];

export const Timeline: React.FC = () => {
  return (
    <div className="relative max-w-5xl mx-auto px-6">
      {/* Desktop Vertical Line (Hidden on mobile) */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-stone-200 -translate-x-1/2 hidden lg:block" />

      <div className="space-y-16 lg:space-y-24">
        {timelineData.map((item, index) => (
          <div key={item.id} className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Timeline Dot (Desktop only) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-nobel-gold rounded-full border-4 border-[#F5F4F0] z-10 hidden lg:block shadow-sm" />

            {/* Image Section */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex justify-center ${index % 2 !== 0 ? 'lg:order-2' : ''}`}
            >
              <div className="w-full max-w-md aspect-[4/3] rounded-xl overflow-hidden border border-stone-200 shadow-sm p-2 bg-white relative group">
                {/* Image Placeholder / Skeleton */}
                <div className="absolute inset-2 bg-stone-100 animate-pulse rounded-lg -z-10" />
                
                <div className="w-full h-full overflow-hidden rounded-lg bg-stone-50">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    onError={(e) => {
                      // Fallback if the thumbnail also fails (e.g. permissions)
                      const target = e.target as HTMLImageElement;
                      if (!target.src.includes('uc?id')) {
                        target.src = `https://drive.google.com/uc?id=${item.image.split('id=')[1].split('&')[0]}`;
                      }
                    }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Content Section */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:order-1 lg:items-end lg:text-right' : ''}`}
            >
              <div className="bg-white p-8 rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow duration-300 max-w-lg">
                <div className="text-nobel-gold font-mono text-xs font-bold tracking-widest uppercase mb-2">
                  {item.date}
                </div>
                <h4 className="font-serif text-2xl text-stone-900 mb-4">
                  {item.title}
                </h4>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};
