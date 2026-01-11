import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Data Analytics",
    color: "from-primary to-primary/60",
    borderColor: "border-primary/30",
    skills: ["Power BI", "Tableau", "SQL", "Excel", "Python", "EDA", "KPI Analysis"],
  },
  {
    title: "Business Intelligence",
    color: "from-secondary to-secondary/60",
    borderColor: "border-secondary/30",
    skills: ["Data Visualization", "Dashboard Design", "Reporting", "Data Storytelling"],
  },
  {
    title: "AI & GenAI",
    color: "from-accent to-accent/60",
    borderColor: "border-accent/30",
    skills: ["AI Tools", "Generative AI", "Prompt Engineering", "AI-Assisted Analytics"],
  },
  {
    title: "Tools & Platforms",
    color: "from-highlight to-highlight/60",
    borderColor: "border-highlight/30",
    skills: ["GitHub", "Power BI Service", "Tableau Public"],
  },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 md:py-32 gradient-bg-subtle">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-medium"
            >
              My Expertise
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2"
            >
              Skills & <span className="gradient-text">Technologies</span>
            </motion.h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + categoryIndex * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`glass-effect rounded-2xl p-6 border-2 ${category.borderColor} transition-all`}
              >
                <h3 className={`text-xl font-bold mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05,
                      }}
                      whileHover={{ scale: 1.1 }}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r ${category.color} text-white cursor-default`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
