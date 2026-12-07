import {loadFont as loadPlusJakartaSans} from "@remotion/google-fonts/PlusJakartaSans";

export const {fontFamily: FONT_PRIMARY} = loadPlusJakartaSans("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_ITALIC} = loadPlusJakartaSans("italic", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});
