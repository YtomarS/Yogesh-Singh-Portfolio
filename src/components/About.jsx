import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiExpress } from "react-icons/si";
import { DiMongodb } from "react-icons/di";

export default function About() {
  return (
    <section className="w-full border-b border-gray-800">
      <div className="max-w-375 mx-auto px-4 sm:px-6 md:px-10 py-14">
        <div className="flex flex-col lg:flex-row gap-8 w-full sm:w-[90%] md:w-[80%] lg:w-[70%] mx-auto  text-white">
          <div className="flex flex-col items-center lg:items-start shrink-0">
            {/* Fixed square wrapper */}
            <div
              className="
                  w-40 h-40
                  sm:w-48 sm:h-48
                  md:w-56 md:h-56
                  lg:w-64 lg:h-64
                  xl:w-72 xl:h-72
                  rounded-full
                  overflow-hidden
                  border border-gray-700 
              "
            >
              <img
                src="./Yogesh-icon.jpeg"
                alt="Yogesh Singh"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Button */}
            <a
              href="/Yogesh Singh.pdf"
              download
              className="
                  mt-5
                  bg-[#C3DAF3] text-black
                  px-6 py-3 lg:my-9
                  rounded-xl
                  lg:mx-auto
                  font-medium
                  transition-all duration-300
                  hover:bg-[#768a9ee3] hover:scale-105
                  active:scale-95
              "
            >
              Download Resume
            </a>
          </div>
          {/* Text Section */}
          <div className="flex flex-col gap-5 text-center lg:text-left">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#C3DAF3]">
              About Me
            </h3>

            <p className="text-base sm:text-lg md:text-xl text-gray-400  leading-relaxed">
              I’m a Frontend UI/UX Developer with hands-on experience in
              building responsive and user-focused web applications using React,
              JavaScript, and Tailwind CSS. I enjoy turning complex ideas into
              clean, intuitive interfaces that deliver smooth user experiences
              across devices.
            </p>

            <p className="text-base sm:text-lg md:text-xl text-gray-400  leading-relaxed">
              I have a basic foundation in the MERN stack and am currently
              learning Node.js and backend concepts. I focus on writing clean,
              scalable frontend code and enjoy collaborating on real-world
              projects.
            </p>

            <p className="text-base sm:text-lg md:text-xl text-gray-400  leading-relaxed">
              I’m passionate about continuous learning, modern UI design, and
              improving performance and usability with every project.
            </p>
          </div>
        </div>

        {/* Skills Section */}

        <div className="flex flex-col items-center  gap-3 py-4 mt-5 px-2 text-[#A7A4A4] cursor-pointer ">
          <div>
            <h1 className="text-3xl sm:text-4xl text-[#C3DAF3] font-semibold">
              Skills
            </h1>
          </div>
          <div className="flex gap-2 ">
            <FaHtml5 className="skills-icons" />
            <FaCss3Alt className="skills-icons " />
            <FaJs className="skills-icons" />
            <RiTailwindCssFill className="skills-icons" />
            <FaReact className="skills-icons" />
            <FaNodeJs className="skills-icons" />
            <SiExpress className="skills-icons" />
            <DiMongodb className="skills-icons" />
          </div>
        </div>
      </div>
    </section>
  );
}
