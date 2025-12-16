"use client";

import { motion } from "framer-motion";
import { BottleneckResult } from "@/lib/bottleneckLogic";
import { getAffiliateLink, getUpgradeSuggestion } from "@/lib/bottleneckLogic";
import { ExternalLink, AlertTriangle, CheckCircle, Skull, ShoppingCart } from "lucide-react";

interface ResultCardProps {
    result: BottleneckResult;
    cpuName: string;
    gpuName: string;
    cpuScore: number;
    gpuScore: number;
}

const SKULL_ASCII = `
    ___________
   /           \\
  /   R.I.P.    \\
 |  YOUR WALLET |
 |  ___     ___ |
 | | X |   | X ||
 |  ‾‾‾     ‾‾‾  |
 |       v       |
 |  \\_________/  |
  \\             /
   ‾‾‾‾‾‾‾‾‾‾‾‾‾
`;

const TROPHY_ASCII = `
    ___________
   '._==_==_=_.'
   .-\\:      /-.
  | (|:.     |) |
   '-|:.     |-'
     \\::.    /
      '::. .'
        ) (
      _.' '._
`;

const MEH_ASCII = `
   _____________
  |             |
  |  ¯\\_(ツ)_/¯  |
  |             |
  |_____________|
`;

export default function ResultCard({
    result,
    cpuName,
    gpuName,
    cpuScore,
    gpuScore,
}: ResultCardProps) {
    const getBorderColor = () => {
        switch (result.severity) {
            case "critical":
                return "border-red-500";
            case "perfect":
                return "border-green-500";
            case "potato":
                return "border-orange-500";
            default:
                return "border-yellow-500";
        }
    };

    const getGlowClass = () => {
        switch (result.severity) {
            case "critical":
                return "glow-red";
            case "perfect":
                return "glow-green";
            case "potato":
                return "glow-orange";
            default:
                return "glow-yellow";
        }
    };

    const getIcon = () => {
        switch (result.severity) {
            case "critical":
                return <Skull className="inline-block" size={32} />;
            case "perfect":
                return <CheckCircle className="inline-block" size={32} />;
            default:
                return <AlertTriangle className="inline-block" size={32} />;
        }
    };

    const getASCII = () => {
        switch (result.severity) {
            case "critical":
                return SKULL_ASCII;
            case "perfect":
                return TROPHY_ASCII;
            default:
                return MEH_ASCII;
        }
    };

    // Affiliate section for ALL verdicts
    const getAffiliateSection = () => {
        if (result.severity === "critical" && result.suggestion) {
            // TRASH: Fix this mess
            return (
                <div className="border-t-2 border-gray-700 pt-6 mt-6">
                    <h3 className="text-red-400 font-bold font-mono mb-3 uppercase">THE FIX:</h3>
                    <p className="text-gray-300 font-mono text-sm mb-4">{result.suggestion.reason}</p>

                    <div className="bg-red-500/10 border border-red-500/30 p-4">
                        <p className="text-white font-mono text-sm mb-3">
                            <span className="text-red-400">Recommended Upgrade:</span>
                            <br />
                            {getUpgradeSuggestion(
                                result.suggestion.component,
                                result.suggestion.component === "cpu" ? cpuScore : gpuScore
                            )}
                        </p>

                        <a
                            href={getAffiliateLink(
                                getUpgradeSuggestion(
                                    result.suggestion.component,
                                    result.suggestion.component === "cpu" ? cpuScore : gpuScore
                                )
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block w-full md:w-auto bg-red-500 hover:bg-red-600 
                         text-white px-6 py-3 font-bold uppercase transition-all
                         hover:glow-red text-center"
                        >
                            <ExternalLink className="inline-block mr-2" size={18} />
                            Check Price on Amazon
                        </a>
                    </div>
                </div>
            );
        } else if (result.severity === "minor") {
            // ACCEPTABLE: Optimize your build
            const weakerComponent = cpuScore < gpuScore ? "cpu" : "gpu";
            const upgradeHardware = getUpgradeSuggestion(
                weakerComponent,
                weakerComponent === "cpu" ? cpuScore : gpuScore
            );

            return (
                <div className="border-t-2 border-gray-700 pt-6 mt-6">
                    <h3 className="text-yellow-400 font-bold font-mono mb-3 uppercase">OPTIMIZATION OPTIONS:</h3>
                    <p className="text-gray-300 font-mono text-sm mb-4">
                        Your build is decent, but you could eliminate the minor bottleneck by upgrading your {weakerComponent.toUpperCase()}.
                    </p>

                    <div className="bg-yellow-500/10 border border-yellow-500/30 p-4">
                        <p className="text-white font-mono text-sm mb-3">
                            <span className="text-yellow-400">Suggested Upgrade:</span>
                            <br />
                            {upgradeHardware}
                        </p>

                        <a
                            href={getAffiliateLink(upgradeHardware)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block w-full md:w-auto bg-yellow-500 hover:bg-yellow-600 
                         text-black px-6 py-3 font-bold uppercase transition-all
                         hover:glow-yellow text-center"
                        >
                            <ExternalLink className="inline-block mr-2" size={18} />
                            View on Amazon
                        </a>
                    </div>
                </div>
            );
        } else if (result.severity === "perfect") {
            // GODLIKE: Buy this beast
            return (
                <div className="border-t-2 border-gray-700 pt-6 mt-6">
                    <h3 className="text-green-400 font-bold font-mono mb-3 uppercase">BUY THIS BUILD:</h3>
                    <p className="text-gray-300 font-mono text-sm mb-4">
                        This is a perfectly balanced system. Ready to make this beast yours?
                    </p>

                    <div className="bg-green-500/10 border border-green-500/30 p-4">
                        <p className="text-white font-mono text-sm mb-3">
                            <span className="text-green-400">Featured Component:</span>
                            <br />
                            {gpuName} {/* Always show the most expensive component (GPU) */}
                        </p>

                        <a
                            href={getAffiliateLink(gpuName)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block w-full md:w-auto bg-green-500 hover:bg-green-600 
                         text-black px-6 py-3 font-bold uppercase transition-all
                         hover:glow-green text-center"
                        >
                            <ShoppingCart className="inline-block mr-2" size={18} />
                            Shop on Amazon
                        </a>
                    </div>
                </div>
            );
        } else if (result.severity === "potato") {
            // TRASH BUT BALANCED: Start fresh
            return (
                <div className="border-t-2 border-gray-700 pt-6 mt-6">
                    <h3 className="text-orange-400 font-bold font-mono mb-3 uppercase">START FRESH:</h3>
                    <p className="text-gray-300 font-mono text-sm mb-4">
                        Consider upgrading to a modern budget build for better performance.
                    </p>

                    <div className="bg-orange-500/10 border border-orange-500/30 p-4">
                        <p className="text-white font-mono text-sm mb-3">
                            <span className="text-orange-400">Budget Recommendations:</span>
                            <br />
                            AMD Ryzen 5 5600X or NVIDIA RTX 3060
                        </p>

                        <a
                            href={getAffiliateLink("AMD Ryzen 5 5600X")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block w-full md:w-auto bg-orange-500 hover:bg-orange-600 
                         text-white px-6 py-3 font-bold uppercase transition-all
                         hover:glow-orange text-center"
                        >
                            <ExternalLink className="inline-block mr-2" size={18} />
                            View Budget Builds
                        </a>
                    </div>
                </div>
            );
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`
        w-full max-w-2xl mx-auto p-6 md:p-8 
        bg-[#1a1a1a] border-4 ${getBorderColor()} ${getGlowClass()}
      `}
        >
            {/* Header */}
            <div className="border-b-2 border-gray-700 pb-4 mb-6">
                <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-mono text-sm">DIAGNOSTIC REPORT</span>
                    <span style={{ color: result.color }} className="font-bold">
                        {getIcon()}
                    </span>
                </div>
            </div>

            {/* Verdict */}
            <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="text-center mb-6"
            >
                <h2
                    className="text-4xl md:text-6xl font-bold uppercase tracking-wider mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: result.color }}
                >
                    {result.verdict}
                </h2>
                <p className="text-gray-400 font-mono">
                    Bottleneck: <span style={{ color: result.color }}>{result.bottleneckPercent}%</span>
                </p>
            </motion.div>

            {/* ASCII Art */}
            <pre
                className="text-center font-mono text-xs md:text-sm mb-6 select-none"
                style={{ color: result.color }}
            >
                {getASCII()}
            </pre>

            {/* Message */}
            <div className="bg-black/50 p-4 border-l-4 mb-6" style={{ borderColor: result.color }}>
                <p className="font-mono text-sm md:text-base text-gray-300 leading-relaxed">
                    {result.message}
                </p>
            </div>

            {/* Hardware Info */}
            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="bg-black/30 p-3 border border-gray-700">
                    <p className="text-gray-500 font-mono text-xs mb-1">CPU</p>
                    <p className="text-white font-mono">{cpuName}</p>
                    <p className="text-green-400 font-mono text-xs mt-1">Score: {cpuScore}</p>
                </div>
                <div className="bg-black/30 p-3 border border-gray-700">
                    <p className="text-gray-500 font-mono text-xs mb-1">GPU</p>
                    <p className="text-white font-mono">{gpuName}</p>
                    <p className="text-green-400 font-mono text-xs mt-1">Score: {gpuScore}</p>
                </div>
            </div>

            {/* Affiliate Section - ALWAYS SHOWN */}
            {getAffiliateSection()}
        </motion.div>
    );
}
