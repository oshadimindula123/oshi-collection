import { useState, useEffect } from 'react';
import { GoldDivider } from '../ui/GoldDivider';

export const Testimonials = ({ testimonials }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-24 bg-stone">
      <div className="max-w-3xl mx-auto px-6 text-center opacity-0 translate-y-8 animate-fade-up">
        <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase text-gold mb-12">
          What They Say
        </p>

        {testimonials.map((testimonial, idx) => (
          <div 
            key={testimonial.id}
            className={`transition-opacity duration-500 ${idx === current ? 'block' : 'hidden'}`}
          >
            <p className="font-display text-2xl lg:text-3xl font-light italic leading-relaxed mb-8 text-noir">
              "{testimonial.quote}"
            </p>
            <GoldDivider className="mb-6" />
            <p className="font-body font-light text-[10px] tracking-[0.3em] uppercase text-warm-grey">
              — {testimonial.author}, {testimonial.location}
            </p>
          </div>
        ))}

        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2 rounded-full transition-all cursor-none ${
                idx === current 
                  ? 'w-6 bg-gold' 
                  : 'w-2 bg-stone border border-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
