import { motion } from "framer-motion";

export function StatusBadge() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-2.5 w-2.5">
        <motion.span 
          className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"
          animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
      </div>
      <span className="text-sm font-medium tracking-wide text-muted-foreground uppercase text-[10px]">
        Building
      </span>
    </div>
  );
}
