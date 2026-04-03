import { Plus } from 'lucide-react';

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 mix-blend-difference text-white pointer-events-none">
      <div className="flex items-center justify-between p-6 md:px-24 pointer-events-auto">
        <a href="/" className="text-[24px] font-bold tracking-tighter-custom lowercase cursor-hover">
          sd
        </a>
        <button className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-hover">
          <Plus size={24} strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
};
