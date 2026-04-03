import { ArrowUpRight } from 'lucide-react';

const PRODUCTS = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    year: '2023',
    price: '$1199',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=1200'
  },
  {
    id: '2',
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    year: '2024',
    price: '$1299',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=1200'
  },
  {
    id: '3',
    name: 'Pixel 8 Pro',
    brand: 'Google',
    year: '2023',
    price: '$999',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=1200'
  },
  {
    id: '4',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    year: '2024',
    price: '$799',
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=1200'
  },
  {
    id: '5',
    name: 'Phone (2)',
    brand: 'Nothing',
    year: '2023',
    price: '$599',
    image: 'https://images.unsplash.com/photo-1621330396163-424a15998183?q=80&w=1200'
  },
  {
    id: '6',
    name: 'Xperia 1 V',
    brand: 'Sony',
    year: '2023',
    price: '$1399',
    image: 'https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=1200'
  }
];

export const ProductGrid = () => {
  return (
    <section className="px-6 md:px-12 py-24 bg-white" id="grid">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
        {PRODUCTS.map((product) => (
          <a key={product.id} href={`#${product.id}`} className="group cursor-hover block">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-6 bg-neutral-100">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <div className="absolute top-4 right-4 p-3 bg-white rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                <ArrowUpRight size={24} className="text-black" />
              </div>
            </div>
            
            <div className="border-t border-black/10 pt-4 flex justify-between items-baseline">
              <h3 className="text-[24px] font-bold tracking-tighter-custom">{product.name}</h3>
              <div className="text-right">
                <span className="block text-[#525252] font-mono tracking-mono text-[14px] uppercase">{product.brand}</span>
                <span className="block text-black font-mono tracking-mono text-[14px]">{product.year} — {product.price}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
