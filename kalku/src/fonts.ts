import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadSans } from "@remotion/google-fonts/PlusJakartaSans";

loadMono("normal", { weights: ["400", "500", "700", "800"], subsets: ["latin"] });
loadSans("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });

export const MONO = "'JetBrains Mono', monospace";
export const SANS = "'Plus Jakarta Sans', sans-serif";
