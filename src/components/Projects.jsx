import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "Digital Menu System for Restaurants",
      desc: "React + PHP + MySQL + JavaScript + QR Code Generator",
      image: "/projects/digital_menu.png",
      github: "https://github.com/abenetdereje2-maker/#",
      progress: 75,
    },
    {
      title: "Hospital Management System",
      desc: "PHP + MySQL + JavaScript",
      image: "/projects/hospital-manage(2).png",
      github:
        "https://github.com/abenetdereje2-maker/Hospital-Management-System-",
      progress: 100,
    },
    {
      title: "Student Management System",
      desc: "React + PHP + MySQL",
      image: "/projects/studenet.png",
      github:
        "https://github.com/abenetdereje2-maker/student-management",
      progress: 60,
    },
     {
      title: "  Ecommerce Mobile App",
      desc: "Python+ Dockerfile + Mackfile",
      image: "/projects/ecommerece.png",
      github:
        "https://github.com/abenetdereje2-maker/Ecommerce-full-stack-",
      progress: 100,
    },
  ];

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          My Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.03,
                y: -10,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-xl"
            >
              {/* Project Image */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover hover:scale-105 transition duration-500"
                />
              </a>

              <div className="p-6">

                {/* Project Title */}
                <h3 className="text-2xl font-bold mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-4">
                  {project.desc}
                </p>

                {/* Progress */}
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-300">
                    Project Progress
                  </span>

                  <span
                    className={`font-bold ${
                      project.progress === 100
                        ? "text-green-400"
                        : "text-blue-400"
                    }`}
                  >
                    {project.progress}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-700 rounded-full h-3 mb-5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{
                      width: `${project.progress}%`,
                    }}
                    transition={{
                      duration: 1.5,
                    }}
                    className={`h-3 rounded-full ${
                      project.progress === 100
                        ? "bg-green-500"
                        : "bg-blue-500"
                    }`}
                  />
                </div>

                {/* Status */}
                <div className="mb-5">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      project.progress === 100
                        ? "bg-green-600 text-white"
                        : "bg-yellow-500 text-black"
                    }`}
                  >
                    {project.progress === 100
                      ? "Completed"
                      : "In Progress"}
                  </span>
                </div>

                {/* GitHub Button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
                >
                  <FaGithub />
                  View Source Code
                </a>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;