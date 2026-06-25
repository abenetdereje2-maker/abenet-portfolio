import { motion } from "framer-motion";

const skills = [
  "React",
  "JavaScript",
  "PHP",
  "MySQL",
  "Flutter",
  "Firebase",
  "Git",
  "Python",
  "C#",
  "JAVA",
];

function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.1,
                rotate: 2,
              }}
              className="bg-slate-700 rounded-xl p-6 text-center shadow-lg"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;