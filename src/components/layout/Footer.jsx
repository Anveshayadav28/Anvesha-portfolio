import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

const Footer = ({ scrollToSection, handleNotImplemented, socialLinks }) => {
  const socialIcons = {
    LinkedIn: Linkedin,
    GitHub: Github,
  };

  return (
    <footer className="py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <span className="text-2xl font-bold gradient-text">
              Anvesha Yadav
            </span>
            <p className="text-gray-400 mt-2">
              AI/ML Developer &amp; Full Stack Engineer building impactful, real-world solutions.
            </p>
          </div>

          <div>
            <span className="font-semibold mb-4 block">Quick Links</span>
            <div className="space-y-2">
              {[
                "Home",
                "About",
                "Projects",
                "Experience",
                "Awards",
                "Contact",
              ].map((link) => (
                <button
                  key={link}
                  onClick={() => scrollToSection(link.toLowerCase())}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="font-semibold mb-4 block">Connect</span>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.name];
                return (
                  Icon && (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 glass-effect rounded-full hover:bg-white/10 transition-colors"
                    >
                      <Icon size={18} />
                    </motion.a>
                  )
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Anvesha Yadav. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
