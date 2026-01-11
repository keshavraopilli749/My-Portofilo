import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Database, BarChart2, PieChart, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Pizza Sales Analysis",
    tools: ["SQL", "Power BI"],
    description:
      "Analyzed pizza sales data using SQL and built Power BI dashboards to track revenue, order trends, top-selling products, and customer demand patterns.",
    github: "https://github.com/keshavraopilli749/Pizza-Sales-Project-SQL-PowerBI-main",
    icon: PieChart,
    gradient: "from-primary to-primary/60",
  },
  {
    title: "US Superstore Dashboard & Storyboard",
    tools: ["Tableau"],
    description:
      "Created interactive Tableau dashboards and storyboards to analyze sales, profit, regional performance, and product categories for data-driven decision-making.",
    github: "https://github.com/keshavraopilli749/US-Superstore-Dashboard-and-Story-Board-main",
    icon: BarChart2,
    gradient: "from-secondary to-secondary/60",
  },
  {
    title: "Sales Report Using Power BI",
    tools: ["Power BI", "Excel"],
    description:
      "Designed an interactive Power BI sales report with KPIs, trend analysis, and category-wise performance insights.",
    github: "https://github.com/keshavraopilli749/Sales_report_using_PowerBi-main",
    icon: LineChart,
    gradient: "from-accent to-accent/60",
  },
  {
    title: "Tableau Analytics Projects Collection",
    tools: ["Tableau"],
    description:
      "A collection of Tableau dashboards focusing on data visualization, KPI tracking, and business insights across multiple datasets.",
    github: "https://github.com/keshavraopilli749/Tableau-Projects-master",
    icon: Database,
    gradient: "from-highlight to-highlight/60",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-20 md:py-32">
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
              My Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-2"
            >
              Featured <span className="gradient-text">Projects</span>
            </motion.h2>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-effect rounded-2xl overflow-hidden group"
              >
                {/* Project Header */}
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />
                
                <div className="p-6">
                  {/* Icon & Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${project.gradient}`}>
                      <project.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 group/btn"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                        View Code
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className={`flex-1 bg-gradient-to-r ${project.gradient} text-white hover:opacity-90 group/btn`}
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                        Details
                      </a>
                    </Button>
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

export default Projects;
