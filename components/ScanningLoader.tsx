"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ScanningLoader() {
    const [progress, setProgress] = useState(0);
    const [dots, setDots] = useState("");

    useEffect(() => {
        const progressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + 2;
            });
        }, 30);

        const dotsInterval = setInterval(() => {
            setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
        }, 300);

        return () => {
            clearInterval(progressInterval);
            clearInterval(dotsInterval);
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12"
        >
            {/* Matrix-style falling characters effect */}
            <div className="relative w-full max-w-md h-32 overflow-hidden mb-8">
                <pre className="absolute inset-0 text-green-400 text-xs font-mono opacity-20 animate-pulse">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="whitespace-nowrap">
                            {Array.from({ length: 60 })
                                .map(() => String.fromCharCode(33 + Math.floor(Math.random() * 94)))
                                .join("")}
                        </div>
                    ))}
                </pre>
            </div>

            <div className="text-center">
                <p className="text-green-400 font-mono text-xl mb-4 tracking-wider">
                    SCANNING HARDWARE{dots}
                </p>

                {/* Progress bar */}
                <div className="w-64 h-2 bg-gray-800 border border-green-500/30">
                    <motion.div
                        className="h-full bg-green-500 shadow-glow-green"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.1 }}
                    />
                </div>

                <p className="text-green-400 font-mono text-sm mt-2">{progress}%</p>

                <div className="mt-6 text-gray-500 font-mono text-xs space-y-1">
                    <p>&gt; Analyzing CPU performance...</p>
                    <p>&gt; Calculating GPU bottleneck...</p>
                    <p>&gt; Cross-referencing benchmark data...</p>
                    <p className="text-yellow-500">&gt; Preparing roast...</p>
                </div>
            </div>
        </motion.div>
    );
}
