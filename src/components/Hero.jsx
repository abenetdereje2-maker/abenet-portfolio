import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaDownload, FaFolderOpen } from "react-icons/fa";


function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex items-center justify-center px-6"
    >
      <div className="text-center max-w-4xl">

        {/* Profile Image */}
        <motion.img
          src="/appic.png"
          alt="Abenet Dereje"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0],
          }}
          transition={{
            duration: 0.8,
            y: {
              repeat: Infinity,
              duration: 3,
            },
          }}
          className="w-40 h-40 md:w-52 md:h-52 rounded-full mx-auto mb-8 border-4 border-blue-500 shadow-2xl object-cover"
        />

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold mb-4"
        >
          Abenet Dereje
        </motion.h1>

        {/* Typing Animation */}
        <TypeAnimation
          sequence={[
            "React Developer",
            2000,
            "Flutter Developer",
            2000,
            "PHP Developer",
            2000,
            "Full Stack Developer",
            2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="block text-2xl md:text-4xl text-blue-400 font-semibold"
        />

        {/* Description */}
      <motion.p
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
  className="text-lg text-gray-300 leading-8"
>

  I enjoy transforming ideas into real-world applications that solve
  business problems and improve user experiences. My focus is on writing
  clean, maintainable code and creating responsive, high-performance
  applications that work seamlessly across different devices and
  platforms.

  <br /><br />

  Currently, I am working on projects such as a Hospital Management System ,
  Digital Menu System, and Student Management System, continuously
  expanding my knowledge in full-stack development, cloud technologies,
  and software architecture.

</motion.p>

        {/* Buttons */}
        <motion.div
  initial={{ opacity: 0, scale: 0.7 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 1 }}
  className="mt-10 flex flex-col md:flex-row justify-center gap-5"
>
  {/* View Projects Button */}
  <a
    href="#projects"
    className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl
    bg-gradient-to-r from-blue-600 to-cyan-500
    text-white font-semibold shadow-xl
    hover:scale-105 hover:shadow-blue-500/50
    transition-all duration-300"
  >
    <FaFolderOpen className="group-hover:rotate-12 transition" />
    View Projects
  </a>

  {/* Download CV Button */}
  <a
    href="/cv/abenetcv.pdf"
    download="abenetcv.pdf"
    className="group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl
    border-2 border-white text-white font-semibold
    backdrop-blur-sm
    hover:bg-white hover:text-slate-900
    hover:scale-105
    transition-all duration-300 shadow-xl"
  >
    <FaDownload className="group-hover:translate-y-1 transition" />
    Download CV
  </a>
</motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-16 text-gray-400 text-sm"
        >
          ↓ Scroll Down
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;