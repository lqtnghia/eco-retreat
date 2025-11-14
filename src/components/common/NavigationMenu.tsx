import { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { FaCaretDown, FaCaretUp } from "react-icons/fa6";
import {
  LocateFixed,
  MapPin,
  LayoutGrid,
  Network,
  Image as ImageIcon,
  BookOpen
} from "lucide-react";

interface MenuItem {
  icon: LucideIcon;
  title: string;
  path: string;
}

const menuItems: MenuItem[] = [
  { icon: LocateFixed, title: "TOÀN CẢNH", path: "/overview" },
  { icon: MapPin, title: "VỊ TRÍ", path: "/location" },
  { icon: LayoutGrid, title: "PHÂN KHU", path: "/subdivision" },
  { icon: Network, title: "TIỆN ÍCH", path: "/utilities" },
  { icon: ImageIcon, title: "GALLERY", path: "/gallery" },
  { icon: BookOpen, title: "E-BROCHURE", path: "/ebrochure" }
];

interface NavigationMenuProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  currentPath: string;
}

export default function NavigationMenu({
  isOpen,
  onToggle,
  onClose,
  currentPath
}: NavigationMenuProps) {
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === "/overview")
      return currentPath === "/" || currentPath === "/overview";
    return currentPath.startsWith(path);
  };

  const handleClick = (path: string) => {
    if (path === "/overview") navigate("/");
    else navigate(path);
    onClose();
  };

  return (
    <>
      <button
        onClick={onToggle}
        className="fixed bottom-0 left-1/2 -translate-x-1/2 h-4 md:h-6 px-10 md:px-16 bg-green-500/85 hover:bg-green-500 flex justify-center items-center cursor-pointer transition-all duration-300 rounded-t-xl md:rounded-t-2xl z-50"
      >
        <div className="relative w-5 h-5">
          <FaCaretUp
            className={`absolute inset-0 text-white transition-all duration-300 ${
              isOpen ? "opacity-0 scale-50" : "opacity-100 scale-100"
            }`}
          />
          <FaCaretDown
            className={`absolute inset-0 text-white transition-all duration-300 ${
              isOpen ? "opacity-100 scale-100" : "opacity-0 scale-50"
            }`}
          />
        </div>
      </button>

      <div
        className={`
        fixed bottom-[3%] left-1/2 -translate-x-1/2 z-40
        w-[90vw] transition-all duration-500 ease-out
        ${
          isOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0 pointer-events-none"
        }
      `}
      >
        <div className="bg-green-500 rounded-2xl shadow-2xl relative">
          <div className="flex items-center justify-between">
            <button className="flex-shrink-0 transition-all">
              <img
                src="/images/logo.png"
                alt="Logo"
                className="
    object-contain drop-shadow-2xl
    w-24
    sm:w-32
    md:w-36
    lg:w-48
    px-3
  "
              />
            </button>

            {menuItems.map((item, index) => {
              const active = isActive(item.path);
              const Icon = item.icon;

              return (
                <button
                  key={index}
                  onClick={() => handleClick(item.path)}
                  className={`group relative flex items-center justify-center
        rounded-2xl px-5 py-1 w-[10%] md:w-[20%] transition-all duration-300 z-10
        ${
          active
            ? "bg-white text-green-600 shadow-2xl"
            : "bg-transparent text-white"
        }
        hover:bg-white hover:text-green-600 hover:shadow-2xl`}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all">
                    <Icon
                      size={28}
                      className={`
    transition-all duration-300 w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7
    ${active ? "text-green-600" : "text-white"}
    group-hover:text-green-600
  `}
                    />
                  </div>

                  <span
                    className={`font-medium text-xs md:text-[10px] sm:text-[8px] hidden lg:block transition-all mt-1 `}
                  >
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
