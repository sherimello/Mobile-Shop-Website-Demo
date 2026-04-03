import { ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-24 pb-8 px-6 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
        <div className="md:col-span-2">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter-custom lowercase mb-6">unique point</h2>
          <p className="text-[#A3A3A3] text-lg max-w-md tracking-custom-body">
            A boutique studio dedicated to sourcing the most advanced communicative hardware. 
            Functionality meets an uncompromised aesthetic.
          </p>
        </div>
        
        <div>
          <h3 className="font-mono text-[14px] uppercase tracking-mono text-[#737373] mb-6">Socials</h3>
          <ul className="space-y-4">
            {['Instagram', 'Twitter', 'LinkedIn', 'Behance'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="group flex items-center gap-2 text-lg hover:text-[#737373] transition-colors duration-500 cursor-hover w-fit">
                  {item}
                  <ArrowUpRight size={16} className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h3 className="font-mono text-[14px] uppercase tracking-mono text-[#737373] mb-6">Contact</h3>
          <ul className="space-y-4">
            <li>
              <a href="mailto:hello@uniquepoint.studio" className="text-lg hover:text-[#737373] transition-colors duration-500 cursor-hover">
                hello@uniquepoint.studio
              </a>
            </li>
            <li>
              <a href="tel:+1234567890" className="text-lg hover:text-[#737373] transition-colors duration-500 cursor-hover">
                +1 (234) 567 890
              </a>
            </li>
            <li className="text-lg text-[#A3A3A3] mt-8">
              120 Studio Row<br />
              Design District, NY 10012
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p className="font-mono text-[14px] tracking-mono text-[#A3A3A3]">
          © {new Date().getFullYear()} UNIQUE POINT. ALL RIGHTS RESERVED.
        </p>
        <p className="font-mono text-[14px] tracking-mono text-[#A3A3A3]">
          DESIGNED WITH DISCIPLINE
        </p>
      </div>
    </footer>
  );
};
