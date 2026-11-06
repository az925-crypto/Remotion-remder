import React from "react";
import {AbsoluteFill, OffthreadVideo, staticFile} from "remotion";
import {ConceptStage} from "./ConceptStage";
import {FinalCard, FinalVeil} from "./FinalCard";
import {Header} from "./Header";
import {Overlay} from "./Overlay";
import {Subtitles} from "./Subtitles";

/**
 * Versi editorial:
 * - rekaman layar mengisi seluruh kanvas (tanpa bezel / bingkai HP)
 * - judul, ilustrasi, dan subtitle menempel langsung di atas video
 */
export const EditorialVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: "#000000"}}>
      <OffthreadVideo
        src={staticFile("video.mp4")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 50%",
        }}
      />

      <Overlay />
      <FinalVeil />
      <Header />
      <ConceptStage />
      <Subtitles />
      <FinalCard />
    </AbsoluteFill>
  );
};
