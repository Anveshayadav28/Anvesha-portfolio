import React from "react";
import { motion } from "framer-motion";
const AboutSection = () => {
  const skills = {
    "Programming Languages": ["Java", "C++", "JavaScript"],
    "Web Development": [
      "HTML, CSS, JavaScript",
      "React.js, Node.js, Express.js",
      "MongoDB (MERN Stack)",
    ],
    "Software Engineering": [
      "Data Structures & Algorithms (DSA)",
      "System Design (learning)",
      "Object-Oriented Programming (OOP)",
    ],
    "DevOps & Tools": ["Git & GitHub", "Docker (learning)", "Postman, VS Code"],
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
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{
            once: true,
          }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            About Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate Computer Science undergraduate with strong skills
              in Java, MERN Stack Development, and Data Structures & Algorithms
              (DSA). I love building impactful web applications, exploring new
              technologies, and solving real-world problems through code.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Beyond academics, I’m a curious learner who enjoys continuous
              self-growth. Whether it’s diving into system design, experimenting
              with blockchain, or improving my communication skills, I’m always
              eager to take on challenges and expand my horizons.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              When I’m not coding, you’ll often find me reading books to broaden
              my perspective and spark creative ideas. My goal is to combine
              technical expertise with innovative thinking to build solutions
              that truly make a difference.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold mb-6 gradient-text">
              Technical Skills
            </h3>
            {Object.entries(skills).map(([category, skillList], index) => (
              <motion.div
                key={category}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{
                  once: true,
                }}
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
