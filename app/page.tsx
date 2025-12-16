"use client";

import { useState } from "react";
import { Hardware, hardwareData } from "@/data/hardwareData";
import { analyzeBottleneck, BottleneckResult } from "@/lib/bottleneckLogic";
import HeroSection from "@/components/HeroSection";
import HardwareSelector from "@/components/HardwareSelector";
import AnalyzeButton from "@/components/AnalyzeButton";
import ScanningLoader from "@/components/ScanningLoader";
import ResultCard from "@/components/ResultCard";

export default function Home() {
  const [selectedCpu, setSelectedCpu] = useState<Hardware | null>(null);
  const [selectedGpu, setSelectedGpu] = useState<Hardware | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<BottleneckResult | null>(null);

  const handleAnalyze = () => {
    if (!selectedCpu || !selectedGpu) return;

    setIsScanning(true);
    setResult(null);

    // Simulate scanning animation (3 seconds)
    setTimeout(() => {
      const analysisResult = analyzeBottleneck(
        selectedCpu.score,
        selectedGpu.score,
        selectedCpu.name,
        selectedGpu.name
      );
      setResult(analysisResult);
      setIsScanning(false);
    }, 3000);
  };

  return (
    <main className="min-h-screen p-4 md:p-8 relative">
      {/* Background grid effect */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(#00ff41 1px, transparent 1px),
              linear-gradient(90deg, #00ff41 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto pt-12">
        <HeroSection />

        {!result && !isScanning && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <HardwareSelector
                label="SELECT CPU"
                options={hardwareData.cpus}
                value={selectedCpu}
                onChange={setSelectedCpu}
                placeholder="Choose your processor..."
              />
              <HardwareSelector
                label="SELECT GPU"
                options={hardwareData.gpus}
                value={selectedGpu}
                onChange={setSelectedGpu}
                placeholder="Choose your graphics card..."
              />
            </div>

            <div className="text-center">
              <AnalyzeButton
                onClick={handleAnalyze}
                disabled={!selectedCpu || !selectedGpu}
              />
            </div>

            {/* Warning disclaimer */}
            <div className="mt-8 border border-gray-700 bg-black/30 p-4">
              <p className="text-gray-500 font-mono text-xs text-center">
                ⚠️ This tool provides AI-powered estimates. Results are for entertainment and
                educational purposes. Always verify with benchmarks before purchasing.
              </p>
            </div>
          </div>
        )}

        {isScanning && <ScanningLoader />}

        {result && selectedCpu && selectedGpu && (
          <div>
            <ResultCard
              result={result}
              cpuName={selectedCpu.name}
              gpuName={selectedGpu.name}
              cpuScore={selectedCpu.score}
              gpuScore={selectedGpu.score}
            />

            <div className="text-center mt-8">
              <button
                onClick={() => {
                  setResult(null);
                  setSelectedCpu(null);
                  setSelectedGpu(null);
                }}
                className="border-2 border-gray-600 text-gray-400 px-8 py-3 
                           hover:border-green-500 hover:text-green-400 transition-all
                           uppercase font-mono text-sm"
              >
                Analyze Another Build
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center mt-16 pb-8">
        <p className="text-gray-600 font-mono text-xs">
          Made with 💀 by Bottleneck God | Affiliate links support this tool
        </p>
      </footer>
    </main>
  );
}
