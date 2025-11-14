import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function LogoLoading() {
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();
  const autoNavRef = useRef<number | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = "/images/logo1.png";
    img.onload = () => setLoaded(true);
    img.onerror = () => setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    autoNavRef.current = window.setTimeout(() => {
      navigate("/overview");
    }, 5000);

    return () => {
      if (autoNavRef.current) {
        clearTimeout(autoNavRef.current);
        autoNavRef.current = null;
      }
    };
  }, [loaded, navigate]);

  const handleStart = () => {
    if (autoNavRef.current) {
      clearTimeout(autoNavRef.current);
      autoNavRef.current = null;
    }
    navigate("/overview");
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-28 bg-black/30 backdrop-blur-sm">
      <div
        className={`transition-all duration-2000 ${
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="relative">
          <img
            src="/images/logo1.png"
            alt="Eco Retreat"
            className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-2xl relative z-30"
          />

          <div className="absolute -inset-14 rounded-full border-4 border-white/40 z-10 pointer-events-none " />

          <div
            className="absolute -inset-14 z-20"
            style={{ animation: "spin 3s linear infinite" }}
          >
            <div className="h-full w-full rounded-full border-4 border-transparent border-t-green-400 border-r-green-400" />
          </div>
        </div>
      </div>

      <button
        className="bg-green-500 text-white uppercase text-sm font-semibold md:text-base text-md py-5 px-20 rounded-2xl shadow-2xl hover:bg-white hover:text-green-600 hover:scale-110 transition-all duration-300 pointer-events-auto border-2 border-green-800"
        onClick={handleStart}
      >
        BẮT ĐẦU
      </button>
    </div>
  );
}
