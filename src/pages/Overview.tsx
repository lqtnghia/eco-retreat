import { useState } from "react";
import Popup from "../components/common/Popup";

import { useImageRotation } from "../hooks/useImageRotation";
import NavigationMenu from "../components/common/NavigationMenu";

const FRAMES_COUNT = 120;

export default function Overview() {
  const [isMenuOpen, setIsMenuOpen] = useState(true);
  const currentPath = window.location.pathname;

  const { currentImgSrc, loaded, togglePlay } = useImageRotation({
    framesCount: FRAMES_COUNT,
    sensitivity: 6,
    autoplayInterval: 240
  });

  const containerStyles: React.CSSProperties = {
    position: "fixed",
    inset: 0,
    zIndex: 0,
    backgroundColor: "#0b0b0b",
    overflow: "hidden",
    touchAction: "none"
  };

  const imgStyles: React.CSSProperties = {
    position: "fixed",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    pointerEvents: "none",
    filter: "brightness(0.85) contrast(1.2) saturate(1.2)",
    transform: "translateZ(0)"
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-0 transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={containerStyles}
      >
        <img src={currentImgSrc} alt="" style={imgStyles} />
      </div>

      <NavigationMenu
        isOpen={isMenuOpen}
        onToggle={() => setIsMenuOpen((v) => !v)}
        onClose={() => setIsMenuOpen(false)}
        currentPath={currentPath}
      />

      <Popup />
    </>
  );
}
