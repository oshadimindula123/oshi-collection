import { GoldDivider } from '../ui/GoldDivider';

export const Lookbook = () => {
  const lookbookItems = [
    { image: 'images/1.jpeg', caption: 'Evening in Paris', span: 'row-span-2' },
    { image: 'images/2.jpeg', caption: 'The Sunday Edit', span: '' },
    { image: 'images/3.jpeg', caption: "Côte d'Azur", span: '' },
    { image: 'images/4.jpeg', caption: 'Gallery Opening', span: 'row-span-2' },
    { image: 'images/5.jpeg', caption: 'Morning Light', span: '' },
    { image: 'images/6.jpeg', caption: 'Atelier Visit', span: '' }
  ];

  return (
    <section className="py-24 lg:py-36" id="lookbook">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 opacity-0 translate-y-8 animate-fade-up">
          <p className="font-body font-light text-[10px] tracking-[0.4em] uppercase text-gold mb-4">
            Visual Diary
          </p>
          <h2 className="font-display text-5xl lg:text-6xl font-light mb-4">Lookbook</h2>
          <GoldDivider />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 h-[600px] opacity-0 translate-y-8 animate-fade-up">
          {lookbookItems.map((item, idx) => (
            <div 
              key={idx}
              className={`overflow-hidden relative group cursor-interactive ${item.span}`}
            >
              <img 
                src={item.image} 
                alt="Lookbook" 
                className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-106"
                onError={(e) => e.target.parentElement.style.background = '#E8E4DE'}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-noir/60 to-transparent px-6 pb-5 pt-8 text-ivory font-display italic text-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                {item.caption}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
