import { useState, useEffect } from 'react';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch('dummy.json');
        const data = await res.json();
        setProducts(data.products);
        setTestimonials(data.testimonials);
      } catch (e) {
        setProducts(getFallbackProducts());
        setTestimonials(getFallbackTestimonials());
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return { products, testimonials, loading };
};

const getFallbackProducts = () => {
  const cats = ['Handbags', 'Totes', 'Clutches'];
  const tags = ['New', 'Bestseller', 'Limited', 'Icon', ''];
  const names = [
    'Lady Oshi', 'Riviera Tote', 'Soir Clutch', 'Maison Shoulder', 'Lumière Mini',
    'Grand Voyage', 'Soirée Minaudière', 'Atelier Bucket', "Côte d'Azur", 'Nuit Envelope',
    'Classique Flap', 'Jardin Woven', 'Bijou Frame', 'Oshi Signature', 'La Perle'
  ];
  const prices = [1290, 980, 650, 1450, 890, 1120, 720, 1050, 860, 540, 1680, 790, 880, 2100, 1100];
  const descs = [
    'A timeless silhouette in supple calfskin.',
    'Spacious and sophisticated everyday companion.',
    'An evening essential. Minimal form, maximal impact.',
    'Architectural lines meet supple leather.',
    'Small in scale, grand in presence.',
    'From boardroom to weekend escape.',
    'An heirloom for the modern woman.',
    'Relaxed structure, refined detail.',
    'Sun-kissed and effortless summer carryall.',
    'The sleekest envelope silhouette.',
    'The quintessential flap bag.',
    'Artisanal weave meets refined structure.',
    'A jewel-frame evening piece.',
    'Our most iconic piece.',
    "A collector's piece."
  ];

  return names.map((name, i) => ({
    id: i + 1,
    name,
    category: cats[i % 3],
    price: prices[i],
    currency: '$',
    description: descs[i],
    colors: ['Noir', 'Ivory', 'Gold'],
    image: `images/${i + 6 <= 18 ? i + 6 : i < 14 ? i + 6 : i === 13 ? 19 : 20}.${i >= 13 ? 'png' : 'jpeg'}`,
    tag: tags[i % 5]
  }));
};

const getFallbackTestimonials = () => {
  return [
    { id: 1, quote: 'The craftsmanship is extraordinary. Every detail is considered, every stitch deliberate.', author: 'Sofia M.', location: 'Milan' },
    { id: 2, quote: "I've owned luxury bags my entire life. Oshi stands alone in its category.", author: 'Camille R.', location: 'Paris' },
    { id: 3, quote: 'Worth every penny. These bags age like fine wine.', author: 'Isabella K.', location: 'London' }
  ];
};
