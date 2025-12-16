"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
        >
            <h1 className="text-6xl md:text-8xl font-bold mb-4 uppercase tracking-wider"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 glow-green">
                    BOTTLENECK
                </span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 glow-green">
                    GOD
                </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
                Judge your rig before you wreck your wallet.
            </p>

            {/* ASCII Art Decoration */}
            <pre className="text-green-400 text-xs md:text-sm mt-8 opacity-30 font-mono">
                {`
    ▄▄▄▄▄▄▄▄▄▄▄  ▄▄▄▄▄▄▄▄▄▄▄ 
    ▐░░░░░░░░░░░▌▐░░░░░░░░░░░▌
    ▐░█▀▀▀▀▀▀▀█░▌▐░█▀▀▀▀▀▀▀▀▀ 
    ▐░▌       ▐░▌▐░▌          
    ▐░█▄▄▄▄▄▄▄█░▌▐░▌ ▄▄▄▄▄▄▄▄ 
    ▐░░░░░░░░░░░▌▐░▌▐░░░░░░░░▌
    ▐░█▀▀▀▀▀▀▀█░▌▐░▌ ▀▀▀▀▀▀█░▌
    ▐░▌       ▐░▌▐░▌       ▐░▌
    ▐░█▄▄▄▄▄▄▄█░▌▐░█▄▄▄▄▄▄▄█░▌
    ▐░░░░░░░░░░░▌▐░░░░░░░░░░░▌
     ▀▀▀▀▀▀▀▀▀▀▀  ▀▀▀▀▀▀▀▀▀▀▀ 
`}
            </pre>
        </motion.div>
    );
}
