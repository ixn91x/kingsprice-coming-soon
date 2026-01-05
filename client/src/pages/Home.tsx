import { Background } from "@/components/Background";
import { StatusBadge } from "@/components/StatusBadge";
import { motion } from "framer-motion";

export default function Home() {
  // Staggered animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] // Custom ease for "premium" feel
      }
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center select-none">
      <Background />

      <motion.main 
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center max-w-2xl mx-auto z-10"
      >
        {/* Status Indicator */}
        <motion.div variants={item} className="mb-12">
          <StatusBadge />
        </motion.div>

        {/* Main Title */}
        <motion.h1 
          variants={item}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white leading-none py-2"
          style={{ fontFamily: "'Oxanium', sans-serif" }}
        >
          KingsPrice.com
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          variants={item}
          className="text-lg md:text-xl text-muted-foreground font-light tracking-wide max-w-md mx-auto"
        >
          Something new is being built.
        </motion.p>

        {/* Tagline - delayed reveal */}
        <motion.div 
          variants={item}
          className="mt-16 pt-8 border-t border-white/5 w-24"
        >
          <span className="block text-xs uppercase tracking-[0.2em] text-white/40 font-semibold whitespace-nowrap -ml-[2.5rem]">
            By gamers. For gamers.
          </span>
        </motion.div>
      </motion.main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-0 right-0 text-center"
      >
        <p className="text-[10px] text-muted-foreground/30 uppercase tracking-widest">
          © {new Date().getFullYear()} KingsPrice.com
        </p>
      </motion.footer>
    </div>
  );
}
