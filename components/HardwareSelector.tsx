"use client";

import { useState } from "react";
import { Hardware } from "@/data/hardwareData";
import { ChevronDown } from "lucide-react";

interface HardwareSelectorProps {
    label: string;
    options: Hardware[];
    value: Hardware | null;
    onChange: (hardware: Hardware) => void;
    placeholder: string;
}

export default function HardwareSelector({
    label,
    options,
    value,
    onChange,
    placeholder,
}: HardwareSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");

    const filteredOptions = options.filter((hw) =>
        hw.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="relative w-full">
            <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider font-mono">
                {label}
            </label>

            <div className="relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full bg-[#1a1a1a] border-2 border-green-500/30 text-left px-4 py-3 md:py-4 
                     rounded-none font-mono text-sm md:text-base
                     hover:border-green-500 hover:glow-green transition-all
                     focus:outline-none focus:border-green-500 focus:glow-green
                     min-h-[44px]"
                    style={{ fontSize: '16px' }}
                >
                    <span className="text-green-400">&gt;</span>{" "}
                    <span className="text-white">
                        {value ? value.name : placeholder}
                    </span>
                    <ChevronDown
                        className={`absolute right-4 top-1/2 -translate-y-1/2 text-green-400 transition-transform ${isOpen ? "rotate-180" : ""
                            }`}
                        size={20}
                    />
                </button>

                {isOpen && (
                    <div className="absolute z-[9999] w-full mt-1 max-h-60 overflow-y-auto bg-black border border-[#00ff41] shadow-2xl isolate">
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-black border-b border-[#00ff41] px-4 py-2 text-white font-mono
                         focus:outline-none placeholder-gray-500"
                            style={{ fontSize: '16px' }}
                            autoFocus
                        />
                        <div className="bg-black">
                            {filteredOptions.map((hw) => (
                                <button
                                    key={hw.id}
                                    onClick={() => {
                                        onChange(hw);
                                        setIsOpen(false);
                                        setSearch("");
                                    }}
                                    className="cursor-pointer px-4 py-3 text-sm text-white bg-black hover:bg-[#00ff41] hover:text-black hover:font-bold transition-colors border-b border-gray-800 last:border-0 w-full text-left font-mono"
                                >
                                    <span className="text-green-400">&gt;</span> {hw.name}
                                    <span className="float-right text-xs">
                                        Score: {hw.score}
                                    </span>
                                </button>
                            ))}
                            {filteredOptions.length === 0 && (
                                <div className="px-4 py-3 text-sm text-gray-500 font-mono bg-black">
                                    No results found
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
