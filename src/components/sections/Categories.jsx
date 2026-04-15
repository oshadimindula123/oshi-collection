export const Categories = ({ onFilterProducts }) => {
  const categories = [
    { name: 'Handbags', image: 'images/3.jpeg', count: '24 Styles', filter: 'Handbags', delay: '0s' },
    { name: 'Totes', image: 'images/4.jpeg', count: '18 Styles', filter: 'Totes', delay: '0.1s' },
    { name: 'Clutches', image: 'images/5.jpeg', count: '12 Styles', filter: 'Clutches', delay: '0.2s' }
  ];

  return (
    <section className="py-6 bg-stone">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-3 gap-3">
          {categories.map((category) => (
            <div 
              key={category.name}
              onClick={() => onFilterProducts(category.filter)}
              className="cursor-interactive relative overflow-hidden aspect-[3/4] cursor-none group opacity-0 translate-y-8 animate-fade-up"
              style={{ transitionDelay: category.delay }}
            >
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => e.target.parentElement.style.background = '#D8D4CE'}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-display text-3xl font-light italic">{category.name}</p>
                <p className="font-body font-light text-[10px] tracking-widest uppercase mt-1 text-white/60">
                  {category.count}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
