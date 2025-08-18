import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      id: 1,
      company: "Glistara Softwares",
      position: "Intern",
      duration: "Recent",
      location: "On-site",
      description:
        "Gained hands-on experience in a professional software development environment, contributing to real-world projects and collaborating with a talented team.",
      logo: "Modern software company logo with abstract shape",
    },
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Work Experience
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            My professional journey and industry exposure.
          </p>
        </motion.div>

        <div className="flex justify-center">
          <div className="w-full max-w-4xl space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass-effect rounded-lg p-8 hover:bg-white/5 transition-all duration-300 flex flex-col md:flex-row items-center gap-8"
              >
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full glass-effect flex items-center justify-center">
                    <Briefcase size={40} className="gradient-text" />
                  </div>
                </div>

                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-1">{exp.position}</h3>
                  <h4 className="text-xl font-medium text-gray-300 mb-3">
                    {exp.company}
                  </h4>
                  <div className="flex flex-col md:flex-row md:items-center gap-x-4 gap-y-2 text-sm text-gray-400 mb-4 justify-center md:justify-start">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <p className="text-gray-300">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
