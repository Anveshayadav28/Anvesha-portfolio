import React from "react";
import { motion } from "framer-motion";

const AboutSection = () => {
  const skills = {
    "Languages": [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "Kotlin",
      "SQL",
      "HTML",
      "CSS",
      "C++",
    ],
    "Frameworks & Libraries": [
      "React.js",
      "Node.js",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Flutter (learning)",
    ],
    "Tools & Platforms": [
      "Git & GitHub",
      "Docker (learning)",
      "GitHub Actions",
      "TFLite",
      "ONNX",
      "Postman",
      "Android Studio",
    ],
    "Databases": ["MongoDB", "PostgreSQL", "Firebase", "Supabase"],
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="absolute inset-0 opacity-5">
        <img
          alt="Abstract workspace background"
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1665938225843-f4126f08d303"
        />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            About Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I am a final-year Computer Science Engineering student with a
              strong interest in AI, software development, and research. My
              experiences at IIT Bhilai and IIIT Naya Raipur introduced me to
              AI-integrated optical image encryption, biomedical signal
              processing, and Edge AI.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I am driven by the idea of using technology to solve real-world
              problems, especially in healthcare and rural communities. Through
              projects like ASHA-AI and my hypertension detection app, I enjoy
              turning technical ideas into solutions with meaningful impact.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Beyond technology, I enjoy public speaking, dancing, painting,
              reading, and driving. I also love collaborating with people,
              taking initiative, and continuously learning new things.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold mb-6 gradient-text">
              Technical Skills
            </h3>
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold text-xl mb-4 text-gray-200">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skillList.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-4 py-2 bg-white/5 rounded-full text-sm glass-effect"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
