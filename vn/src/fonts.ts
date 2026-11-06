import {loadFont as loadArchivoBlack} from "@remotion/google-fonts/ArchivoBlack";
import {loadFont as loadSpaceMono} from "@remotion/google-fonts/SpaceMono";
import {loadFont as loadInter} from "@remotion/google-fonts/Inter";
import {loadFont as loadSpaceGrotesk} from "@remotion/google-fonts/SpaceGrotesk";
import {loadFont as loadJetBrainsMono} from "@remotion/google-fonts/JetBrainsMono";
import {loadFont as loadInstrumentSerif} from "@remotion/google-fonts/InstrumentSerif";

/* ---------- Versi klasik (tetap dipakai komposisi MainClassic) ---------- */
export const {fontFamily: FONT_HEADLINE} = loadArchivoBlack("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_CODE} = loadSpaceMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_BODY} = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});

/* ---------- Versi editorial ---------- */
export const {fontFamily: FONT_GROTESK} = loadSpaceGrotesk("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_MONO} = loadJetBrainsMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_SERIF} = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});
