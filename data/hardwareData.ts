export interface Hardware {
    id: string;
    name: string;
    score: number;
    searchQuery: string;
}

export interface HardwareDatabase {
    cpus: Hardware[];
    gpus: Hardware[];
}

export const hardwareData: HardwareDatabase = {
    cpus: [
        // Flagship (90-100)
        { id: "i9-14900k", name: "Intel Core i9-14900K", score: 98, searchQuery: "Intel+Core+i9-14900K" },
        { id: "i9-13900k", name: "Intel Core i9-13900K", score: 95, searchQuery: "Intel+Core+i9-13900K" },
        { id: "ryzen-9-7950x", name: "AMD Ryzen 9 7950X", score: 97, searchQuery: "AMD+Ryzen+9+7950X" },
        { id: "ryzen-9-7900x", name: "AMD Ryzen 9 7900X", score: 93, searchQuery: "AMD+Ryzen+9+7900X" },

        // High-end (70-90)
        { id: "i7-14700k", name: "Intel Core i7-14700K", score: 88, searchQuery: "Intel+Core+i7-14700K" },
        { id: "i7-13700k", name: "Intel Core i7-13700K", score: 85, searchQuery: "Intel+Core+i7-13700K" },
        { id: "ryzen-7-7800x3d", name: "AMD Ryzen 7 7800X3D", score: 90, searchQuery: "AMD+Ryzen+7+7800X3D" },
        { id: "ryzen-7-7700x", name: "AMD Ryzen 7 7700X", score: 82, searchQuery: "AMD+Ryzen+7+7700X" },
        { id: "i5-14600k", name: "Intel Core i5-14600K", score: 78, searchQuery: "Intel+Core+i5-14600K" },
        { id: "i5-13600k", name: "Intel Core i5-13600K", score: 75, searchQuery: "Intel+Core+i5-13600K" },

        // Mid-range (50-70)
        { id: "ryzen-5-7600x", name: "AMD Ryzen 5 7600X", score: 68, searchQuery: "AMD+Ryzen+5+7600X" },
        { id: "i5-12600k", name: "Intel Core i5-12600K", score: 65, searchQuery: "Intel+Core+i5-12600K" },
        { id: "ryzen-5-5600x", name: "AMD Ryzen 5 5600X", score: 58, searchQuery: "AMD+Ryzen+5+5600X" },
        { id: "i5-12400f", name: "Intel Core i5-12400F", score: 55, searchQuery: "Intel+Core+i5-12400F" },

        // Budget (30-50)
        { id: "ryzen-5-5500", name: "AMD Ryzen 5 5500", score: 45, searchQuery: "AMD+Ryzen+5+5500" },
        { id: "i3-12100f", name: "Intel Core i3-12100F", score: 42, searchQuery: "Intel+Core+i3-12100F" },
        { id: "ryzen-3-4100", name: "AMD Ryzen 3 4100", score: 35, searchQuery: "AMD+Ryzen+3+4100" },

        // Low-end (<30)
        { id: "pentium-g7400", name: "Intel Pentium G7400", score: 25, searchQuery: "Intel+Pentium+G7400" },
        { id: "athlon-3000g", name: "AMD Athlon 3000G", score: 20, searchQuery: "AMD+Athlon+3000G" },
    ],

    gpus: [
        // Flagship (90-100)
        { id: "rtx-4090", name: "NVIDIA RTX 4090", score: 100, searchQuery: "NVIDIA+RTX+4090" },
        { id: "rtx-4080-super", name: "NVIDIA RTX 4080 Super", score: 92, searchQuery: "NVIDIA+RTX+4080+Super" },
        { id: "rx-7900xtx", name: "AMD RX 7900 XTX", score: 90, searchQuery: "AMD+RX+7900+XTX" },

        // High-end (70-90)
        { id: "rtx-4070-ti-super", name: "NVIDIA RTX 4070 Ti Super", score: 85, searchQuery: "NVIDIA+RTX+4070+Ti+Super" },
        { id: "rtx-4070-super", name: "NVIDIA RTX 4070 Super", score: 80, searchQuery: "NVIDIA+RTX+4070+Super" },
        { id: "rx-7900xt", name: "AMD RX 7900 XT", score: 82, searchQuery: "AMD+RX+7900+XT" },
        { id: "rtx-4070", name: "NVIDIA RTX 4070", score: 75, searchQuery: "NVIDIA+RTX+4070" },
        { id: "rx-7800xt", name: "AMD RX 7800 XT", score: 73, searchQuery: "AMD+RX+7800+XT" },

        // Mid-range (50-70)
        { id: "rtx-4060-ti", name: "NVIDIA RTX 4060 Ti", score: 65, searchQuery: "NVIDIA+RTX+4060+Ti" },
        { id: "rx-7700xt", name: "AMD RX 7700 XT", score: 68, searchQuery: "AMD+RX+7700+XT" },
        { id: "rtx-4060", name: "NVIDIA RTX 4060", score: 58, searchQuery: "NVIDIA+RTX+4060" },
        { id: "rx-7600", name: "AMD RX 7600", score: 55, searchQuery: "AMD+RX+7600" },
        { id: "rtx-3060", name: "NVIDIA RTX 3060", score: 52, searchQuery: "NVIDIA+RTX+3060" },

        // Budget (30-50)
        { id: "rx-6600", name: "AMD RX 6600", score: 45, searchQuery: "AMD+RX+6600" },
        { id: "gtx-1660-super", name: "NVIDIA GTX 1660 Super", score: 40, searchQuery: "NVIDIA+GTX+1660+Super" },
        { id: "rx-6500xt", name: "AMD RX 6500 XT", score: 35, searchQuery: "AMD+RX+6500+XT" },

        // Low-end (<30)
        { id: "gtx-1650", name: "NVIDIA GTX 1650", score: 28, searchQuery: "NVIDIA+GTX+1650" },
        { id: "rx-550", name: "AMD RX 550", score: 20, searchQuery: "AMD+RX+550" },
        { id: "gt-1030", name: "NVIDIA GT 1030", score: 15, searchQuery: "NVIDIA+GT+1030" },
    ],
};
