import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = ({ handleNotImplemented, toast }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "🚧 Contact Form Not Implemented",
        description:
          "This feature isn't active yet, but you can reach out to me directly at srishti19ag@gmail.com!",
        duration: 5000,
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Let's connect and build something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold">Let's Connect</h3>
            <p className="text-gray-300 text-lg">
              I'm always excited to discuss new projects, creative ideas, or
              opportunities to be part of an innovative team. Feel free to reach
              out.
            </p>
            <div className="space-y-6">
              <motion.a
                href="mailto:srishti19ag@gmail.com"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4 glass-effect p-4 rounded-lg hover:bg-white/10 transition-colors"
              >
                <div className="p-3 bg-white/10 rounded-full">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="font-medium">Email</div>
                  <span className="text-gray-400 hover:text-white transition-colors">
                    srishti19ag@gmail.com
                  </span>
                </div>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-effect p-8 rounded-lg space-y-6"
            >
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full p-3 bg-white/5 border rounded-lg transition-all peer ${
                    errors.name ? "border-red-500" : "border-white/20"
                  } focus:ring-2 focus:ring-white/50 focus:outline-none`}
                  placeholder=" "
                />
                <label
                  htmlFor="name"
                  className={`absolute left-3 top-3 text-gray-400 transition-all duration-300 transform origin-top-left pointer-events-none peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-white ${
                    formData.name ? "scale-75 -translate-y-6 text-white" : ""
                  }`}
                >
                  Name
                </label>
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full p-3 bg-white/5 border rounded-lg transition-all peer ${
                    errors.email ? "border-red-500" : "border-white/20"
                  } focus:ring-2 focus:ring-white/50 focus:outline-none`}
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className={`absolute left-3 top-3 text-gray-400 transition-all duration-300 transform origin-top-left pointer-events-none peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-white ${
                    formData.email ? "scale-75 -translate-y-6 text-white" : ""
                  }`}
                >
                  Email
                </label>
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div className="relative group">
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full p-3 bg-white/5 border rounded-lg transition-all peer ${
                    errors.subject ? "border-red-500" : "border-white/20"
                  } focus:ring-2 focus:ring-white/50 focus:outline-none`}
                  placeholder=" "
                />
                <label
                  htmlFor="subject"
                  className={`absolute left-3 top-3 text-gray-400 transition-all duration-300 transform origin-top-left pointer-events-none peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-white ${
                    formData.subject ? "scale-75 -translate-y-6 text-white" : ""
                  }`}
                >
                  Subject
                </label>
                {errors.subject && (
                  <p className="text-red-400 text-xs mt-1">{errors.subject}</p>
                )}
              </div>

              <div className="relative group">
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full p-3 bg-white/5 border rounded-lg transition-all resize-none peer ${
                    errors.message ? "border-red-500" : "border-white/20"
                  } focus:ring-2 focus:ring-white/50 focus:outline-none`}
                  placeholder=" "
                />
                <label
                  htmlFor="message"
                  className={`absolute left-3 top-3 text-gray-400 transition-all duration-300 transform origin-top-left pointer-events-none peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-white ${
                    formData.message ? "scale-75 -translate-y-6 text-white" : ""
                  }`}
                >
                  Message
                </label>
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
