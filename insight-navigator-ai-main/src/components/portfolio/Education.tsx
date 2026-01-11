import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, BookOpen, Award } from "lucide-react";

const educationItems = [
  {
    icon: GraduationCap,
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    institution: "Vignan Institute of Technology and Science",
    year: "2026",
    grade: "CGPA: 7.28 / 10.00 (Till 6th Semester)",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: BookOpen,
    degree: "Pre-University Education",
    institution: "Akshara Junior College",
    year: "2022",
    grade: "Percentage: 86.9%",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Award,
    degree: "Secondary Education",
    institution: "Purnodaya High School",
    year: "2020",
    grade: "CGPA: 10.00 / 10.00",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
];

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Title */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-medium"
            >
              Academic Background
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2"
            >
              <span className="gradient-text">Education</span>
            </motion.h2>
          </div>

          {/* Education Items */}
          <div className="space-y-6">
            {educationItems.map((item, index) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass-effect rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${item.bgColor} flex-shrink-0`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-xl font-bold text-foreground">
                        {item.degree}
                      </h3>
                      <span className="text-primary font-semibold text-lg mt-1 md:mt-0">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-muted-foreground font-medium mb-2">
                      {item.institution}
                    </p>
                    <p className="text-sm text-muted-foreground font-medium">
                      {item.grade}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;

