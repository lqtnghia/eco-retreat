import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function GlobalBackground() {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const img = new Image();
    img.src = "/panos/bgLoading.jpg";
    img.onload = () => setLoaded(true);
    img.onerror = () => {
      console.error("Failed to load background image");
      setLoaded(true);
    };
  }, []);

  const isLoadingPage = location.pathname === "/";

  if (!isLoadingPage) return null;

  return (
    <>
      <div
        className={`fixed inset-0 z-0 bg-cover bg-center bg-fixed transition-opacity duration-3000 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage: `url('/panos/bgLoading.jpg')`,
          filter: "brightness(0.85) contrast(1.15) saturate(1.1)"
        }}
      />

      <div className="fixed inset-0 z-10 bg-gradient-to-b " />
      <div className="fixed inset-0 z-10 bg-green-800/25 backdrop-blur-sm" />
    </>
  );
}
