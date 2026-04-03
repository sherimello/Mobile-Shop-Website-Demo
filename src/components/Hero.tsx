import { motion } from 'framer-motion';

export const Hero = () => {
  const headline = "UNIQUE POINT";
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      }
    }
  };

  const item = {
    hidden: { y: "100%" },
    show: { 
      y: "0%",
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center pt-32 pb-16 px-6">
      <div className="text-center overflow-hidden">
        <motion.h1 
          className="text-[12vw] font-bold tracking-tighter-custom leading-[0.9] uppercase flex justify-center"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {headline.split("").map((char, index) => (
            <motion.span 
              key={index} 
              variants={item}
              className="inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>
      </div>
      
      <motion.p 
        className="text-[24px] text-[#525252] mt-8 max-w-2xl text-center tracking-custom-body"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        A curated selection of modern communicative devices. Engineered for elegance, designed for the bold.
      </motion.p>
    </section>
  );
};
