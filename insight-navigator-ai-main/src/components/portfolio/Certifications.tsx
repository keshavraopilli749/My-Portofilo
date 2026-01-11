import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const certifications = [
  {
    title: "A Crash Course in Data Science",
    issuer: "Coursera",
    category: "Data Science",
    pdfPath: "/certificates/A_crash_course_in_DS.pdf",
  },
  {
    title: "AI with Data Science",
    issuer: "Coursera",
    category: "Artificial Intelligence",
    pdfPath: "/certificates/AI_with_Data_Science.pdf",
  },
  {
    title: "Generative AI with Copilot",
    issuer: "Coursera",
    category: "Generative AI",
    pdfPath: "/certificates/Gen_AI_with_copilot.pdf",
  },
  {
    title: "Prompt Engineering with GPT",
    issuer: "Coursera",
    category: "AI & Prompt Engineering",
    pdfPath: "/certificates/Prompt_Engineering_with_GPT.pdf",
  },
  {
    title: "Excel Automation using ChatGPT",
    issuer: "Data Analytics Course",
    category: "Data Analytics",
    pdfPath: "/certificates/Excel_Automation_using_ChatGPT.pdf",
  },
  {
    title: "Machine Learning with Python",
    issuer: "IBM",
    category: "Machine Learning",
    pdfPath: "/certificates/Machine_Learning_With_Python_IBM.pdf",
  },
  {
    title: "Python Programming",
    issuer: "Infosys Springboard",
    category: "Programming",
    pdfPath: "/certificates/INFOSYS_SPRINGBOARD_PYTHON.pdf",
  },
];

const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-20 md:py-32 gradient-bg-subtle">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Title */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-medium"
            >
              Professional Development
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2"
            >
              <span className="gradient-text">Certifications</span>
            </motion.h2>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="glass-effect rounded-2xl p-6 flex flex-col"
              >
                {/* Icon */}
                <div className="mb-4">
                  <div className="p-3 rounded-xl gradient-bg w-fit">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-1 font-medium">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-primary font-medium mb-4">
                    {cert.category}
                  </p>
                </div>

                {/* View Certificate Button */}
                <Button
                  size="sm"
                  className="w-full gradient-bg text-white hover:opacity-90 group"
                  asChild
                >
                  <a
                    href={cert.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Certificate
                    <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;

