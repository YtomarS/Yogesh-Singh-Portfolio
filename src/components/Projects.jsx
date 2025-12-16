

export default function Projects() {
  const projects=[
  {
    img:'./QR-Attendance.png',
    title:'QR-Based Attendance System',
    url:'https://qr-based-attendance-ten.vercel.app/',
    desc:'Developed a QR Code–based Attendance Management System using HTML, CSS and JavaScript.'
  },{
    img:'./React-ai-tool.png',
    title:'React-ai-tool',
    url:'https://react-ai-tool-taupe.vercel.app/',
    desc:'Developed an Al-powered tool using React.js and integrated with Gemini API.'
  },{
    img:'./LandingPage.png',
    title:'LandingPage',
    url:'https://next-js-landing-page-lemon.vercel.app/',
    desc:'Built a fully responsive landing page using Next.js and Tailwind CSS, focusing on smooth user experience.'
  },
];
  return (
    <section id="projects" className="w-full border-b border-gray-800 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 py-14">

        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#C3DAF3] font-semibold">
            My Projects
          </h2>
          <p className="mt-3 text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl">
            Discover the projects that showcase my passion for design and innovation
          </p>
        </div>

        {/* Projects Grid */}
        <div
          className="
            grid gap-6
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            
          "
        >
          {projects.map((item) => (
            <div
              key={item}
              className="
                bg-[#0f172a]
                border border-gray-700
                rounded-2xl
                overflow-hidden
                hover:scale-[1.02]
                transition-transform duration-300
              "
            >
              {/* Image */}
              <img
                src={item.img}
                alt="QR-Based-attendance-System"
                className="w-full h-44 sm:h-48 md:h-52 object-cover"
              />

              {/* Content */}
              <div className="p-4">
                <a href={item.url} target="blank" className="text-lg sm:text-xl text-[#C3DAF3] hover:text-[#9fbfe6] transition-colors underline-offset-4 hover:underline">
                  {item.title}
                </a>

                <p className="mt-2 text-sm sm:text-base text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

