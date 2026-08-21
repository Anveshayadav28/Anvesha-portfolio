import React, { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const ProjectsSection = ({ handleNotImplemented }) => {
  const [filter, setFilter] = useState("all");

  // Projects with a live URL come first, as requested
  const projects = [
    {
      id: 1,
      title: "ASHA — AI Career Guidance Chatbot",
      description:
        "A conversational AI chatbot for personalised student career guidance with multi-turn dialogue and real-time LLM API integration. Built with a React.js frontend and Node.js backend.",
      tech: ["React.js", "Node.js", "LLM API"],
      category: "fullstack",
      live: "https://asha-career-ai.netlify.app/",
    },
    {
      id: 2,
      title: "Mandi — Agricultural Marketplace",
      description:
        "A full-stack web platform connecting farmers and service providers for marketplace access and government scheme information. Containerised with Docker and deployed via a GitHub Actions CI/CD pipeline.",
      tech: ["React.js", "Node.js", "MongoDB", "Docker", "GitHub Actions"],
      category: "fullstack",
      live: "http://51.20.60.217",
    },
    {
      id: 3,
      title: "RetinaSense AI",
      description:
        "A multi-phase deep learning pipeline for retinal disease detection, progression risk prediction, and biomarker extraction across 9 ophthalmology datasets. Achieves 96.58% classification accuracy and surpasses the AREDS2 clinical benchmark with 0.9751 AUC-ROC.",
      tech: ["Python", "TensorFlow", "Keras", "PyTorch", "Deep Learning"],
      category: "ai",
      github: "https://github.com/Anveshayadav28",
    },
    {
      id: 4,
      title: "VibeForge",
      description:
        "An AI-powered Spotify reimagination featuring intelligent playlist generation and multi-turn AI journaling. Integrates both local (Ollama/Mistral-7B) and cloud-based (Gemini 2.0 Flash) LLMs for a hybrid, privacy-aware music experience.",
      tech: ["React.js", "Node.js", "Ollama", "Mistral-7B", "Gemini 2.0 Flash"],
      category: "fullstack",
      github: "https://github.com/Anveshayadav28",
    },
    {
      id: 5,
      title: "Sickle — Sickle Cell Detection App",
      description:
        "An offline Android app for sickle cell disease detection from blood smear images, built for rural and zero-connectivity healthcare settings. Combines EfficientNet-B0, YOLOv8, and LSTM in a single on-device inference pipeline via TFLite and ONNX.",
      tech: ["Kotlin", "TFLite", "ONNX", "EfficientNet-B0", "YOLOv8", "LSTM"],
      category: "ai",
      github: "https://github.com/Anveshayadav28",
    },
    {
      id: 6,
      title: "Hypertension Classification System",
      description:
        "An Android application that captures PPG signals via smartphone camera and classifies hypertension in real time using a compressed ML model deployed on-device via TFLite — no internet connection required.",
      tech: ["Kotlin", "TFLite", "Android Studio", "PPG Signal Processing"],
      category: "ai",
      github: "https://github.com/Anveshayadav28",
    },
  ];

  const categories = [];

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
            A showcase of my recent work across AI/ML and full-stack development.
          </p>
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
                  <div className="flex space-x-4">
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-white/20 rounded-full backdrop-blur-sm"
                      >
                        <Github size={20} />
                      </motion.a>
                    )}
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-white/20 rounded-full backdrop-blur-sm"
                      >
                        <ExternalLink size={20} />
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed line-clamp-3">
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
