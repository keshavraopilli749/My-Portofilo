import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Brain, BarChart3, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: BarChart3,
    title: "BI Expert",
    description: "Power BI & Tableau specialist",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: TrendingUp,
    title: "Data-Driven",
    description: "SQL & Python proficiency",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: Brain,
    title: "AI-Powered",
    description: "GenAI-assisted analytics",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Lightbulb,
    title: "Insight-Focused",
    description: "Business problem solver",
    color: "text-highlight",
    bgColor: "bg-highlight/10",
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Title */}
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary font-medium"
            >
              About Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2"
            >
              <span className="gradient-text">Data & Business Intelligence</span>
            </motion.h2>
          </div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="glass-effect rounded-2xl p-8 md:p-10 mb-12"
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I have hands-on experience delivering <span className="text-foreground font-medium">Business Intelligence projects</span> focused 
              on sales analysis, KPI tracking, and performance reporting. My work emphasizes turning complex datasets 
              into clear, decision-ready insights through interactive dashboards.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I work extensively with <span className="text-primary font-medium">SQL, Power BI, Tableau, Excel, and Python</span> to 
              perform data cleaning, exploratory analysis, and visualization. I specialize in building dashboards 
              that help stakeholders quickly understand trends, patterns, and opportunities.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I actively leverage <span className="text-accent font-medium">AI and Generative AI tools</span> to 
              accelerate exploratory data analysis, automate insight generation, and improve analytical 
              productivity—enabling faster and smarter data-driven decision-making.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-effect rounded-xl p-6 text-center cursor-default"
              >
                <div
                  className={`w-12 h-12 rounded-lg ${item.bgColor} flex items-center justify-center mx-auto mb-3`}
                >
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
