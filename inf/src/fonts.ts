import {loadFont as loadArchivoBlack} from "@remotion/google-fonts/ArchivoBlack";
import {loadFont as loadInstrumentSerif} from "@remotion/google-fonts/InstrumentSerif";
import {loadFont as loadSpaceMono} from "@remotion/google-fonts/SpaceMono";
import {loadFont as loadInter} from "@remotion/google-fonts/Inter";

export const {fontFamily: FONT_HEADLINE} = loadArchivoBlack("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_SERIF} = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_CODE} = loadSpaceMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

export const {fontFamily: FONT_BODY} = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
  ignoreTooManyRequestsWarning: true,
});
