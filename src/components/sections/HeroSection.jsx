import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
const HeroSection = ({
  scrollToSection,
  handleNotImplemented,
  socialLinks,
}) => {
  const socialIcons = {
    LinkedIn: Linkedin,
    GitHub: Github,
  };
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-gray-800" />
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="space-y-6"
          >
            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
              }}
              className="text-5xl lg:text-7xl font-bold gradient-text"
            >
              Srishti Agrawal
            </motion.h1>
            <motion.h2
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
              }}
              className="text-2xl lg:text-3xl font-light text-gray-300"
            >
              MERN-Stack Developer
            </motion.h2>
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.6,
              }}
              className="text-lg text-gray-400 max-w-lg"
            >
              Crafting digital experiences with modern technologies and
              innovative solutions. Passionate about creating scalable
              applications that make a difference.
            </motion.p>
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.8,
              }}
              className="flex flex-wrap gap-4"
            >
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-white text-black hover:bg-gray-200 transition-colors"
              >
                Get In Touch
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("projects")}
                className="border-white text-white hover:bg-white hover:text-black transition-colors"
              >
                View Projects
              </Button>
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1,
              }}
              className="flex space-x-4"
            >
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.name];
                return (
                  Icon && (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{
                        scale: 1.2,
                        y: -2,
                      }}
                      whileTap={{
                        scale: 0.9,
                      }}
                      className="p-3 rounded-full glass-effect hover:bg-white/10 transition-colors"
                    >
                      <Icon size={20} />
                    </motion.a>
                  )
                );
              })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-white/80"
                style={{
                  width: "340px",
                  height: "340px",
                }}
              />
              {/* Optional: soft glow behind image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 rounded-full bg-white/10 blur-2xl"></div>
              </div>
              <img
                alt="Portrait of Srishti Agrawal"
                className="w-80 h-80 rounded-full object-cover border-4 border-white/40 shadow-2xl relative"
                src="/public/srishti.jpg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
