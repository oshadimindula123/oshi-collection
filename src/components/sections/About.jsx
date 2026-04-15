import { GoldDivider } from '../ui/GoldDivider';

export const About = () => {
  const stats = [
    { value: '40+', label: 'Hours per piece' },
    { value: '100%', label: 'Handcrafted' },
    { value: '12', label: 'Master artisans' },
    { value: '2024', label: 'Founded' }
  ];

  return (
    <section className="py-24 lg:py-36" id="about">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 opacity-0 translate-y-8 animate-fade-up">
            <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase text-gold mb-6">
              Our Story
            </p>
            <h2 className="font-display text-5xl lg:text-6xl font-light mb-6">
              The Oshi<br/><em>Atelier</em>
            </h2>
            <GoldDivider className="ml-0 mb-8" />
            <p className="font-body font-light leading-relaxed mb-6 text-warm-grey">
              Born from a passion for exceptional craft, Oshi was founded on a singular belief: that a bag should be both art and companion.
            </p>
            <p className="font-body font-light leading-relaxed mb-12 text-warm-grey">
              Each piece passes through the hands of master artisans, spending over 40 hours in creation before it is deemed worthy of the Oshi name.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-12">
              {stats.map((stat, idx) => (
                <div key={idx}>
                  <p className="font-display text-4xl font-light text-gold">{stat.value}</p>
                  <p className="font-body font-light text-[10px] tracking-widest uppercase mt-1 text-warm-grey">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 overflow-hidden aspect-square opacity-0 translate-y-8 animate-fade-up animation-delay-200">
            <img 
              src="images/18.jpeg" 
              alt="Atelier"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              onError={(e) => e.target.parentElement.style.background = '#E8E4DE'}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
