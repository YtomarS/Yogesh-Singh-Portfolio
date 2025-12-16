export default function Home() {
  return (
    <section className="w-full border-b border-gray-800 scroll-mt-16 mt-3 overflow-hidden">
      <div className="max-w-375 mx-auto px-4 sm:px-6 md:px-10 py-14">
        {/* Text Content */}
        <div
          className="
            flex flex-col gap-4 sm:gap-5 md:gap-6
            w-full sm:w-[90%] md:w-[80%] lg:w-[60%]
            mx-auto text-white text-center
          "
        >
          <h4
            className="
              text-lg text-gray-400 
              animate-[fadeUp_0.8s_ease-out_forwards]
              opacity-0
            "
          >
            🖐️ Hello, I'm Yogesh Singh
          </h4>

          <h1
            className="
              text-3xl sm:text-5xl md:text-6xl lg:text-7xl
              leading-tight font-semibold text-[#C3DAF3]
              animate-[fadeUp_0.8s_ease-out_0.2s_forwards]
              opacity-0
            "
          >
            Frontend-Focused MERN Stack Developer
          </h1>

          <p
            className="
              text-base sm:text-lg md:text-xl lg:text-2xl
              text-gray-400  leading-relaxed
              animate-[fadeUp_0.8s_ease-out_0.4s_forwards]
              opacity-0
            "
          >
            MERN Stack Developer with a strong focus on frontend architecture and UI design, 
              skilled in building modern, scalable, and responsive web applications using React, 
                Node.js, Express, and MongoDB.
          </p>
        </div>

        {/* Buttons */}
        <div
          className="
            mt-8 flex flex-col sm:flex-row gap-4
            w-full sm:w-[90%] md:w-[80%] lg:w-[60%]
            mx-auto justify-center
            animate-[fadeUp_0.8s_ease-out_0.6s_forwards]
            opacity-0
          "
        >
          <button
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="
              bg-[#C3DAF3] text-black px-6 py-3 sm:py-4 rounded-xl
              font-medium
              transition-all duration-300
              hover:bg-[#768a9ee3] hover:scale-105
              active:scale-95
            "
          >
            Hire me 
          </button>

          <button
            className="
              bg-[#16171B] text-white px-6 py-3 sm:py-4 rounded-xl
              shadow-inner
              transition-all duration-300
              hover:bg-[rgb(38,40,47)] hover:scale-105
              active:scale-95
            "
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Discover my journey
          </button>
        </div>

        {/* Inline keyframes */}
        <style jsx>{`
          @keyframes fadeUp {
            0% {
              opacity: 0;
              transform: translateY(30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </section>
  );
}
