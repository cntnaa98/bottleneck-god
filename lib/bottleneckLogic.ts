export interface BottleneckResult {
    verdict: string;
    severity: 'critical' | 'minor' | 'perfect' | 'potato';
    color: string;
    message: string;
    bottleneckPercent: number;
    suggestion?: {
        component: 'cpu' | 'gpu';
        reason: string;
    };
}

export function analyzeBottleneck(
    cpuScore: number,
    gpuScore: number,
    cpuName: string,
    gpuName: string
): BottleneckResult {
    const gap = Math.abs(cpuScore - gpuScore);
    const bottleneckPercent = Math.round((gap / Math.max(cpuScore, gpuScore)) * 100);
    const avgScore = (cpuScore + gpuScore) / 2;

    // "Potato God" Prevention: Low-end balanced builds
    if (bottleneckPercent < 10 && avgScore < 40) {
        return {
            verdict: "TRASH BUT BALANCED",
            severity: "potato",
            color: "#ff6b00",
            message: "Your PC is perfectly balanced trash. It sucks equally in all areas. Respect.",
            bottleneckPercent,
        };
    }

    // Critical bottleneck (>30%)
    if (bottleneckPercent > 30) {
        const isCpuBottleneck = cpuScore < gpuScore;
        return {
            verdict: "TRASH",
            severity: "critical",
            color: "#ff0040",
            message: isCpuBottleneck
                ? `Your GPU is a Ferrari stuck in traffic behind your potato CPU. Embarrassing.`
                : `Your CPU is wasted potential. That GPU is holding it back like an anchor.`,
            bottleneckPercent,
            suggestion: {
                component: isCpuBottleneck ? 'cpu' : 'gpu',
                reason: isCpuBottleneck
                    ? `Your ${cpuName} can't keep up with the ${gpuName}. Upgrade your CPU.`
                    : `Your ${gpuName} is too weak for the ${cpuName}. Get a better GPU.`,
            },
        };
    }

    // Perfect balance (<10%)
    if (bottleneckPercent < 10) {
        return {
            verdict: "GODLIKE",
            severity: "perfect",
            color: "#00ff41",
            message: "Perfect balance. You actually know what you're doing. Rare.",
            bottleneckPercent,
        };
    }

    // Acceptable (10-30%)
    return {
        verdict: "ACCEPTABLE",
        severity: "minor",
        color: "#ffaa00",
        message: "Not terrible, but not impressive either. You're the vanilla ice cream of PC builders.",
        bottleneckPercent,
    };
}

export function getUpgradeSuggestion(
    component: 'cpu' | 'gpu',
    currentScore: number
): string {
    const targetScore = Math.min(currentScore + 20, 100);

    if (component === 'cpu') {
        if (targetScore >= 90) return "Intel Core i9-14900K or AMD Ryzen 9 7950X";
        if (targetScore >= 75) return "AMD Ryzen 7 7800X3D or Intel Core i7-14700K";
        if (targetScore >= 60) return "AMD Ryzen 5 7600X or Intel Core i5-13600K";
        return "AMD Ryzen 5 5600X or Intel Core i5-12400F";
    } else {
        if (targetScore >= 90) return "NVIDIA RTX 4090 or AMD RX 7900 XTX";
        if (targetScore >= 75) return "NVIDIA RTX 4070 Super or AMD RX 7900 XT";
        if (targetScore >= 60) return "NVIDIA RTX 4060 Ti or AMD RX 7700 XT";
        return "AMD RX 6600 or NVIDIA RTX 3060";
    }
}

export function getAffiliateLink(hardwareName: string): string {
    const affiliateTag = "bottleneckgod-20"; // Replace with your actual Amazon Associates ID
    const searchQuery = hardwareName.replace(/\s+/g, '+');
    return `https://www.amazon.com/s?k=${searchQuery}&tag=${affiliateTag}`;
}
