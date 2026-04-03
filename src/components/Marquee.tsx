const MARQUEE_IMAGES = [
  "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=600",
  "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=600",
  "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600",
  "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=600",
  "https://images.unsplash.com/photo-1621330396163-424a15998183?q=80&w=600",
  "https://images.unsplash.com/photo-1533228100845-08145b01de14?q=80&w=600",
];

export const Marquee = () => {
  // Duplicate images for seamless looping
  const duplicatedImages = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES, ...MARQUEE_IMAGES];

  const getBorderRadius = (index: number) => {
    const pattern = index % 3;
    if (pattern === 0) return '100px 0 0 0'; // Card A
    if (pattern === 1) return '0 100px 0 40px'; // Card B
    return '40px'; // Card C
  };

  return (
    <section className="w-full overflow-hidden py-16 cursor-hover group" aria-hidden="true">
      <div className="flex w-[300%] hover:[&>div]:!animate-play-state-paused">
        <div
          className="flex gap-8 px-4 w-fit animate-marquee hover:animate-pause"
          style={{
            animation: "marquee 30s linear infinite"
          }}
        >
          {duplicatedImages.map((src, index) => (
            <div 
              key={index} 
              className="relative w-[50vw] sm:w-[30vw] md:w-[20vw] shrink-0 group/card"
              style={{ 
                aspectRatio: "5/7", 
                borderRadius: getBorderRadius(index),
                overflow: "hidden",
                transform: "translateZ(0)"
              }}
            >
              <img 
                src={src} 
                alt={`Marquee image ${index}`}
                className="w-full h-full object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:grayscale-0 group-hover/card:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee:hover {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
};
