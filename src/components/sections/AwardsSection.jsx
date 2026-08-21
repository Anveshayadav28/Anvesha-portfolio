import React from "react";
import { motion } from "framer-motion";

const AwardsSection = () => {
  const awards = [
    {
      title: "AI/ML Research Intern – IIT Bhilai",
      description:
        "Selected for research at IIT Bhilai's Optics Research Lab, working on AI-integrated optical image encryption — a highly competitive opportunity at a premier institution.",
      icon: "🏛️",
    },
    {
      title: "Research Intern – IIIT Naya Raipur",
      description:
        "Contributed to biomedical signal processing and Edge AI research at IIIT Naya Raipur, applying ML to real-world healthcare challenges.",
      icon: "🔬",
    },
    {
      title: "RetinaSense AI – 96.58% Accuracy",
      description:
        "Built a retinal disease detection pipeline surpassing the published AREDS2 clinical benchmark with an AUC-ROC of 0.9751 across 9 ophthalmology datasets.",
      icon: "👁️",
    },
    {
      title: "Edge AI & On-Device Deployment",
      description:
        "Designed and deployed real-time ML inference pipelines (TFLite, ONNX) for zero-connectivity settings — including sickle cell detection and hypertension classification apps.",
      icon: "📱",
    },
    {
      title: "Full-Stack CI/CD Deployment",
      description:
        "Containerised and deployed Mandi, a full-stack agricultural platform, using Docker and a GitHub Actions CI/CD pipeline on a live cloud server.",
      icon: "🚀",
    },
    {
      title: "Leadership & Community",
      description:
        "Active in public speaking, technical communities, and collaborative projects — consistently taking initiative and mentoring peers.",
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
            Awards &amp; Achievements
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
