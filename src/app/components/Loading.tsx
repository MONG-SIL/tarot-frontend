import { motion } from 'motion/react';

export function Loading() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#1A1A2E] to-[#3A0CA3] flex items-center justify-center z-50">
      <div className="text-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-6xl mb-4"
        >
          🔮
        </motion.div>
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-white/80"
        >
          카드를 해석하고 있어요...
        </motion.p>
      </div>
    </div>
  );
}
