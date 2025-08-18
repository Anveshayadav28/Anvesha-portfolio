import React from "react";
import { motion } from "framer-motion";

const AwardsSection = () => {
  const awards = [
    {
      title: "Flipkart GRiD 7.0 (2025)",
      description:
        "Cleared multiple rounds, showcasing strong problem-solving and system design skills.",
      icon: "🏆",
    },
    {
      title: "Hackathon Participation",
      description:
        "Built innovative solutions in college-level hackathons using MERN stack & AI integration.",
      icon: "💡",
    },
    {
      title: "Data Structures & Algorithms",
      description:
        "Completed Striver’s A2Z DSA Sheet, strengthening concepts in arrays, graphs, and dynamic programming.",
      icon: "💻",
    },
    {
      title: "GSSoC'25 Campus Ambassador",
      description: "Promoted open source contribution in the campus.",
      icon: "🤝",
    },
    {
      title: "Academic Excellence",
      description:
        "Consistently performed well in CSE coursework with a focus on Java & Software Development.",
      icon: "🎓",
    },
    {
      title: "Leadership & Initiative",
      description:
        "Actively involved in college coding clubs & technical communities.",
      icon: "🌟",
    },
  ];

  return (
    <section
      id="awards"
      className="py-20 bg-gradient-to-b from-black to-gray-900"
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
            Awards & Achievements
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of my key accomplishments and milestones.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {awards.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="glass-effect rounded-lg p-6 hover:bg-white/10 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="text-5xl mb-4">{award.icon}</div>
              <h3 className="text-xl font-bold mb-3">{award.title}</h3>
              <p className="text-gray-300 text-sm">{award.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
