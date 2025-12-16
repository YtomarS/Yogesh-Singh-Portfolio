import { GoDotFill } from "react-icons/go";
import { FaHome, FaUser, FaPhoneAlt } from "react-icons/fa";
import { MdWork } from "react-icons/md";

export default function Navbar() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  return (
    <nav className="sticky top-0 z-50 w-full  bg-[#1E1F23]/95 backdrop-blur border-b border-gray-800">
      {/* Content wrapper aligns with App sections */}
      <div
        className="max-w-[1500px] mx-auto flex items-center justify-between
                      h-16 px-4 sm:px-6 md:px-10"
      >
        {/* Left Section */}
        <div className="flex items-center gap-2">
          <img
            src="./Yogesh.jpeg"
            alt="Yogesh Singh"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-gray-700"
          />

          {/* Desktop only */}
          <div className="hidden lg:flex flex-col leading-tight">
            <span className="text-sm font-semibold text-white">
              Yogesh Singh
            </span>
            <span className="text-xs text-[#999] flex items-center gap-1">
              <GoDotFill className="text-green-500" />
              Available to work
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 sm:gap-8 md:gap-12 text-lg sm:text-xl">
          <FaHome
            title="Home"
            onClick={() => scrollToSection("home")}
            className="nav-icon"
          />
          <MdWork
            title="Projects"
            onClick={() => scrollToSection("projects")}
            className="nav-icon"
          /> 
          <FaUser
            title="About"
            onClick={() => scrollToSection("about")}
            className="nav-icon"
          />
          <FaPhoneAlt
            title="Contact"
            onClick={() => scrollToSection("contact")}
            className="nav-icon"
          />
        </div>
      </div>
    </nav>
  );
}
