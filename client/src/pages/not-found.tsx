import { Link } from "wouter";
import { motion } from "framer-motion";
import { Background } from "@/components/Background";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <Background />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="z-10 flex flex-col items-center"
      >
        <h1 className="text-8xl font-bold text-white/10 mb-4 font-display">404</h1>
        <p className="text-xl text-muted-foreground mb-8">This page does not exist.</p>
        
        <Link href="/" className="px-6 py-2 rounded-full border border-white/10 text-sm hover:bg-white/5 transition-colors text-muted-foreground hover:text-white">
          Return Home
        </Link>
      </motion.div>
    </div>
  );
}
