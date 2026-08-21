import React from "react";
import { motion } from "framer-motion";
import {
  Moon,
  Sun,
  Menu,
  X,
  Home,
  User,
  FolderOpen,
  Briefcase,
  Award,
  MessageSquare,
} from "lucide-react";

const Header = ({
  isDark,
  toggleTheme,
  isMenuOpen,
  setIsMenuOpen,
  scrollToSection,
}) => {
  const navItems = [
    { name: "Home", id: "hero", icon: Home },
    { name: "About", id: "about", icon: User },
    { name: "Projects", id: "projects", icon: FolderOpen },
    { name: "Experience", id: "experience", icon: Briefcase },
    { name: "Awards", id: "awards", icon: Award },
    { name: "Contact", id: "contact", icon: MessageSquare },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-40 glass-effect"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold gradient-text cursor-pointer"
          onClick={() => scrollToSection("hero")}
        >
          A.Y.
        </motion.div>

        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection(item.id)}
              className="flex items-center space-x-2 text-sm font-medium hover:text-white transition-colors"
            >
              <item.icon size={16} />
              <span>{item.name}</span>
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-full glass-effect"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-full glass-effect"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden glass-effect border-t"
        >
          <div className="container mx-auto px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection(item.id)}
                className="flex items-center space-x-3 w-full text-left p-3 rounded-lg hover:bg-white/5 transition-colors"
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
