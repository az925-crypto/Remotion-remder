import {loadFont as loadJakarta} from "@remotion/google-fonts/PlusJakartaSans";
import {loadFont as loadMono} from "@remotion/google-fonts/JetBrainsMono";

export const {fontFamily: FONT_SANS} = loadJakarta("normal", {
  weights: ["500", "700", "800"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_MONO} = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});
