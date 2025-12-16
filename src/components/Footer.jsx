// import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

// export default function Footer() {
//   return (
//     <section className="py-6 w-full sm:w-[90%] lg:w-[80%] mx-auto pb-10">
//       <div className="flex flex-col group">
//         {/* Profile Image */}
//         <div className="flex justify-center">
//           <img
//             onClick={() =>
//               document.getElementById("home")?.scrollIntoView({
//                 behavior: "smooth",
//               })
//             }
//            className="
//               w-28 h-28
//               sm:w-32 sm:h-32 
//               lg:w-40 lg:h-40
//               p-2 sm:p-3 cursor-pointer 
//               mt-7 sm:mt-14 lg:mt-12
//               shadow-2xl border-2 rounded-full 
              
//            "
//             src="./Yogesh.jpeg"
//             alt="Yogesh Singh"
//           />
          
          
//         </div>

//         {/* Name & Title */}
//         <div className="flex flex-col mt-4 px-3 sm:px-5 items-center text-center">
//           <h1
//             className="
//           text-3xl
//           sm:text-4xl
//           lg:text-5xl
//           text-[#BFBDBD] font-normal
//         "
//           >
//             Yogesh Singh
//           </h1>

//           <h4
//             className="
//           mt-2
//           text-lg
//           sm:text-xl
//           lg:text-2xl
//           leading-relaxed
//           text-[#A7A4A4]
//         "
//           >
//             Frontend UI/UX Developer & MERN Stack Developer
//           </h4>
//         </div>

//         {/* Contact Section */}
//         <div
//           className="
//         grid grid-cols-1
//         lg:grid-cols-3
//         gap-6
//         mx-auto
//         py-5
//         w-full sm:w-[90%] lg:w-[80%]
//       "
//         >
//           {/* Phone */}
//           <div className="flex flex-col items-center justify-center py-3">
//             <h3 className="text-lg sm:text-xl text-gray-400 ">Call me on:</h3>
//             <p className="text-xl sm:text-2xl text-[#BFBDBD]">
//               +91 80576 59472
//             </p>
//           </div>

//           {/* Email */}
//           <div className="flex flex-col items-center justify-center py-3">
//             <h3 className="text-lg sm:text-xl text-gray-400 ">Email me at:</h3>
//             <p className="text-lg sm:text-2xl text-[#BFBDBD] break-all text-center">
//               ytomars9837@gmail.com
//             </p>
//           </div>

//           {/* Social Links */}
//           <div className="flex flex-col items-center justify-center py-3">
//             <h3 className="text-lg sm:text-xl text-gray-400 ">Follow me on:</h3>
//             <span className="flex gap-4 mt-2 text-xl sm:text-2xl text-[#BFBDBD]">
//               <a
//                 href="https://www.linkedin.com/in/yogesh-singh8057/"
//                 target="blank"
//                 className="hover:text-white transition"
//               >
//                 <FaLinkedin />
//               </a>
//               <a
//                 href="https://github.com/ytomars"
//                 target="blank"
//                 className="hover:text-white transition"
//               >
//                 <FaGithub />
//               </a>
//               <a
//                 href="https://www.instagram.com/yst8057"
//                 target="blank"
//                 className="hover:text-white transition"
//               >
//                 <FaInstagram />
//               </a>
//             </span>
//           </div>
//         </div>
//         <hr className="border-b border-gray-800 w-full" my-7  /> 
//         <p className="text-white self-center  py-7">Designed by Yogesh Singh</p>
//       </div>
//     </section>
//   );
// }


import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <section className="py-6 w-full sm:w-[90%] lg:w-[80%] mx-auto pb-10">
      <div className="flex flex-col">

        {/* Profile Image */}
        <div className="flex justify-center">
          <div className="relative group cursor-pointer">
            {/* Default Image */}
            <img
              onClick={() =>
                document.getElementById("home")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              src="./Yogesh.jpeg"
              alt="Yogesh Singh"
              className="
                w-28 h-28
                sm:w-32 sm:h-32 
                lg:w-40 lg:h-40
                p-2 sm:p-3
                mt-7 sm:mt-14 lg:mt-12
                shadow-2xl border-2 rounded-full
                transition-all duration-300
                group-hover:opacity-0 group-hover:scale-105
              "
            />

            {/* Hover Image */}
            <img
              onClick={() =>
                document.getElementById("home")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              src="./Arrow.png"   
              alt="Go to top"
              className="
                absolute inset-0
                bg-gray-400
                w-28 h-28
                sm:w-32 sm:h-32 
                lg:w-40 lg:h-40
                p-2 sm:p-3
                mt-7 sm:mt-14 lg:mt-12
                shadow-2xl border-2 rounded-full
                opacity-0
                transition-all duration-300
                group-hover:opacity-100 group-hover:scale-105
              "
            />
          </div>
        </div>

        {/* Name & Title */}
        <div className="flex flex-col mt-4 px-3 sm:px-5 items-center text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#BFBDBD] font-normal">
            Yogesh Singh
          </h1>

          <h4 className="mt-2 text-lg sm:text-xl lg:text-2xl leading-relaxed text-[#A7A4A4]">
            Frontend UI/UX Developer & MERN Stack Developer
          </h4>
        </div>

        {/* Contact Section */}
        <div
          className="
            grid grid-cols-1
            lg:grid-cols-3
            gap-6
            mx-auto
            py-5
            w-full sm:w-[90%] lg:w-[80%]
          "
        >
          {/* Phone */}
          <div className="flex flex-col items-center justify-center py-3">
            <h3 className="text-lg sm:text-xl text-gray-400">
              Call me on:
            </h3>
            <p className="text-xl sm:text-2xl text-[#BFBDBD]">
              +91 80576 59472
            </p>
          </div>

          {/* Email */}
          <div className="flex flex-col items-center justify-center py-3">
            <h3 className="text-lg sm:text-xl text-gray-400">
              Email me at:
            </h3>
            <p className="text-lg sm:text-2xl text-[#BFBDBD] break-all text-center">
              ytomars9837@gmail.com
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center justify-center py-3">
            <h3 className="text-lg sm:text-xl text-gray-400">
              Follow me on:
            </h3>
            <span className="flex gap-4 mt-2 text-xl sm:text-2xl text-[#BFBDBD]">
              <a
                href="https://www.linkedin.com/in/yogesh-singh8057/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://github.com/ytomars"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.instagram.com/yst8057"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                <FaInstagram />
              </a>
            </span>
          </div>
        </div>

        <hr className="border-b border-gray-800 w-full my-7" />

        <p className="text-white self-center py-7">
          Designed by Yogesh Singh
        </p>

      </div>
    </section>
  );
}