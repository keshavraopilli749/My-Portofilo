import { motion } from "framer-motion";
import { Download, Mail, ChevronRight, Award, Briefcase, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const stats = [
  { icon: Code, label: "Projects", value: 5 },
  { icon: Award, label: "Certifications", value: 7 },
  { icon: Briefcase, label: "Passout", value: 2026 },
];

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const fullText = "Data Analyst | AI & GenAI-Driven Analytics";
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  // Typing animation effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Image with Animated Gradient Border */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 relative"
          >
            <motion.div
              className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full relative"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-secondary blur-md opacity-75" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-secondary p-1">
                <div className="w-full h-full rounded-full bg-muted flex items-center justify-center text-4xl md:text-5xl font-bold text-primary">
                  KR
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Pulsing Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <motion.span
              className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 relative overflow-hidden"
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(var(--primary), 0.7)",
                  "0 0 0 10px rgba(var(--primary), 0)",
                  "0 0 0 0 rgba(var(--primary), 0)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <span className="relative z-10 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Available for opportunities
              </span>
            </motion.span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="text-foreground">Hi, I'm </span>
            <motion.span
              className="gradient-text inline-block"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              Keshav Rao Pilli
            </motion.span>
          </motion.h1>

          {/* Typing Animation for Role */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl lg:text-3xl font-semibold text-primary mb-4 min-h-[2.5rem] md:min-h-[3rem]"
          >
            {typedText}
            {!isTypingComplete && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-0.5 h-6 md:h-8 bg-primary ml-1 align-middle"
              />
            )}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Turning data into actionable business insights using analytics and AI
          </motion.p>

          {/* Enhanced CTA Buttons with 3D Effects */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="gradient-bg text-white shadow-lg hover:shadow-2xl hover:shadow-primary/50 transition-all group relative overflow-hidden"
                asChild
              >
                <a href="#projects">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <span className="relative z-10 flex items-center">
                    View Projects
                    <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </a>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary/50 hover:bg-primary/10 hover:border-primary shadow-md hover:shadow-xl hover:shadow-primary/30 transition-all group"
                asChild
              >
                <a href="/Keshav_Rao_Data_Analyst_Resume_2026.pdf" download>
                  <Download className="mr-2 group-hover:scale-110 group-hover:-translate-y-1 transition-transform" />
                  Download Resume
                </a>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="secondary"
                className="shadow-md hover:shadow-xl transition-all group"
                asChild
              >
                <a href="#contact">
                  <Mail className="mr-2 group-hover:scale-110 group-hover:rotate-12 transition-transform" />
                  Contact
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats Counter Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-effect rounded-xl p-4 md:p-6 text-center group cursor-default"
              >
                <motion.div
                  className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-2 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </motion.div>
                <motion.div
                  className="text-2xl md:text-3xl font-bold gradient-text mb-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  {stat.value}
                  {stat.label === "Projects" && "+"}
                </motion.div>
                <div className="text-xs md:text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
