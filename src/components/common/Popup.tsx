import { useState } from "react";

export default function Popup() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/45">
      <div className="w-[90%] md:w-[520px] h-[300px] md:h-[400px] xl:w-[580px] xl:h-[450px] p-5 md:p-8 xl:p-10 flex flex-col justify-center items-center gap-5 md:gap-10 border-2 rounded-2xl overflow-hidden border-green-500 backdrop-blur-sm">
        <h1 className="text-green-500 text-2xl md:text-2xl xl:text-3xl font-bold text-center uppercase">
          Hướng dẫn thao tác
        </h1>
        <div className="flex w-full justify-center items-center gap-5">
          <img
            className="w-16 h-16 xl:w-20 xl:h-20 object-contain"
            alt="hand_icon"
            src="/icons/hand_icon.png"
          ></img>
          <p className="text-white text-sm md:text-base"> hoặc</p>
          <img
            className="w-16 h-16 xl:w-20 xl:h-20 object-contain"
            alt="mouse"
            src="/icons/mouse_icon.png"
          ></img>
        </div>
        <p className="text-white text-sm md:text-xl px-10 md:px-16 text-center">
          {" "}
          Kéo sang trái hoặc phải để trải nghiệm toàn cảnh dự án
        </p>

        <button
          className="bg-green-500 text-white uppercase text-sm font-semibold md:text-base text-md py-5 px-20 rounded-2xl shadow-2xl hover:bg-white hover:text-green-600 hover:scale-105 transition-all duration-300 pointer-events-auto border-2 border-green-800"
          onClick={() => setIsOpen(false)}
        >
          ĐÃ HIỂU
        </button>
      </div>
    </div>
  );
}
