import React, { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const ProjectsSection = ({ handleNotImplemented }) => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "NextStep-AI",
      description:
        "An AI-powered platform featuring resume building, AI-driven interview preparation, and cover letter management to help prepare for their interviews.",
      tech: [
        "React",
        "Node.js",
        "Prisma + Neon (PostgreSQL)",
        "Express",
        " Tailwind CSS",
        "Shadcn UI",
      ],
      category: "mern",
      github: "https://github.com/srishti19ag/NextStepAI-",
      live: "https://lnkd.in/dt-8FqBH",
    },
    {
      id: 2,
      title: "AlgoAid",
      description:
        "A Chrome extension I built to give you AI-generated hints and full solutions right on the problem page.",
      tech: ["React", "Node.js", "Gemini/OpenAI API", "TailwindCSS"],
      category: "mern",
      github: "https://lnkd.in/d_KqcFrY",
      // live: "#",
    },
    {
      id: 3,
      title: "MEDINEX",
      description:
        "A robust web application for early detection of diseases like breast cancer, lung cancer, diabetes etc",
      tech: ["React", "Node.js", "TailwindCSS", "Python"],
      category: "mern",
      // github: "#",
      // live: "#",
    },
    {
      id: 4,
      title: "Portfolio Website",
      description:
        "This very portfolio, built with React, Framer Motion, and TailwindCSS.",
      tech: ["React", "Framer Motion", "TailwindCSS"],
      category: "frontend",
      github: "#",
      live: "#",
    },
    {
      id: 5,
      title: "Weather App",
      description:
        "A React based weather application to find the currennt weather of any place with accuracy.",
      tech: ["React", "TailwindCSS"],
      category: "mern",
      github: "https://github.com/srishti19ag/weatherAppReact",
      live: "https://weather-app-react-one-kohl.vercel.app",
    },
  ];

  const categories = [
    // { id: "all", name: "All Projects" },
    // { id: "mern", name: "MERN Stack" },
    // { id: "frontend", name: "Frontend" },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-b from-gray-900 to-black"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of my recent work and personal projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-full transition-all text-sm font-medium ${
                filter === category.id
                  ? "bg-white text-black"
                  : "glass-effect hover:bg-white/10"
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -10 }}
              className="glass-effect rounded-lg overflow-hidden group"
            >
              <div className="relative overflow-hidden h-48 group">
                <img
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  src="https://images.unsplash.com/photo-1572177812156-58036aae439c"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.title === "MEDINEX" ? (
                    <span className="text-white text-lg font-semibold">
                      Coming Soon..
                    </span>
                  ) : (
                    <div className="flex space-x-4">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleNotImplemented(project.github)}
                        className="p-3 bg-white/20 rounded-full backdrop-blur-sm"
                      >
                        <Github size={20} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleNotImplemented(project.live)}
                        className="p-3 bg-white/20 rounded-full backdrop-blur-sm"
                      >
                        <ExternalLink size={20} />
                      </motion.button>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm h-16">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-white/10 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
