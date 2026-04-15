import { useState } from 'react';
import { Button } from '../ui/Button';

export const Newsletter = ({ onSubscribe }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      onSubscribe(email);
      setEmail('');
    }
  };

  return (
    <section className="py-24" style={{ background: 'var(--newsletter-bg)' }}>
      <div className="max-w-xl mx-auto px-6 text-center opacity-0 translate-y-8 animate-fade-up">
        <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase mb-6" style={{ color: '#D4B87A' }}>
          Stay Connected
        </p>
        <h2 className="font-display text-4xl lg:text-5xl font-light mb-4" style={{ color: '#FAF8F4' }}>
          The Inner Circle
        </h2>
        <p className="font-body font-light text-sm leading-relaxed mb-10" style={{ color: 'rgba(250,248,244,0.6)' }}>
          Be the first to know about new arrivals, exclusive events, and atelier stories.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-0">
          <input 
            type="email" 
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-transparent border-none border-b py-2.5 outline-none w-70 font-body font-light text-sm tracking-wider placeholder:text-white/40"
            style={{ 
              borderColor: 'rgba(255,255,255,0.3)',
              color: '#FAF8F4'
            }}
          />
          <Button variant="primary" className="mt-4 sm:mt-0 sm:ml-6 py-2.5 px-8">
            Subscribe
          </Button>
        </form>

        <p className="font-body font-light text-[10px] tracking-wide mt-6" style={{ color: 'rgba(250,248,244,0.4)' }}>
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};
