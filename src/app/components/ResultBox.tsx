import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ResultBoxProps {
  icon: string;
  title: string;
  content: string;
  delay?: number;
}

export function ResultBox({ icon, title, content, delay = 0 }: ResultBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{icon}</span>
        <h3 className="text-[#1A1A2E]">{title}</h3>
      </div>
      <p className="text-[#1A1A2E]/80 leading-relaxed whitespace-pre-wrap">
        {content}
      </p>
    </motion.div>
  );
}
