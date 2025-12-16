"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

interface AnalyzeButtonProps {
    onClick: () => void;
    disabled: boolean;
}

export default function AnalyzeButton({ onClick, disabled }: AnalyzeButtonProps) {
    return (
        <motion.button
            onClick={onClick}
            disabled={disabled}
            whileHover={!disabled ? { scale: 1.05 } : {}}
            whileTap={!disabled ? { scale: 0.95 } : {}}
            className={`
        w-full md:w-auto px-12 py-4 bg-transparent border-2 
        font-bold uppercase tracking-widest text-lg
        transition-all duration-300 mt-8
        disabled:opacity-50 disabled:cursor-not-allowed
        ${disabled
                    ? "border-gray-400"
                    : "border-green-500 hover:bg-green-500/10 hover:glow-green"
                }
      `}
            style={{
                fontFamily: "'Space Grotesk', sans-serif",
                color: disabled ? '#d1d5db' : '#00ff41'  // Force green color for visibility
            }}
        >
            <Zap className="inline-block mr-2" size={24} />
            {disabled ? "SELECT HARDWARE" : "ANALYZE BUILD"}
        </motion.button>
    );
}
