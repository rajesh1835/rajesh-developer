import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Eknal Route",
    description:
      "A full-stack URL shortening and analytics platform with authentication, role-based access control, QR code generation, link analytics, scheduled links, and organization management.",
    technologies: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "Redis",
      "Celery",
      "Tailwind CSS",
    ],
    github: "#",
    demo: "#",
    featured: true,
  },

  {
    title: "Product Recommendation System",
    description:
      "Built a recommendation system that analyzes user-product interactions and generates personalized product recommendations using machine learning techniques.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Recommendation Systems",
      "Streamlit",
    ],
    github: "https://github.com/rajesh1835/Product-Recommendation-System",
    demo: "#",
    featured: false,
  },

  {
    title: "Air Quality Prediction",
    description:
      "A machine learning application that predicts Air Quality Index using pollutant measurements and a trained regression model.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Streamlit",
    ],
    github:
      "https://github.com/rajesh1835/Air-Quality-Prediction-",
    demo: "#",
    featured: false,
  },

  {
    title: "Text Emotion Detection",
    description:
      "A natural language processing application that classifies emotions from text using TF-IDF feature extraction and machine learning models.",
    technologies: [
      "Python",
      "NLP",
      "NLTK",
      "Scikit-learn",
      "TF-IDF",
    ],
    github:
      "https://github.com/rajesh1835/Text-Emotion-Detection",
    demo:
      "https://rajesh1835-text-emotion-detection-app.streamlit.app",
    featured: false,
  },

  {
    title: "Portfolio Website",
    description:
      "A modern responsive developer portfolio built to showcase my projects, technical skills, certifications, and professional journey.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    github:
      "https://github.com/rajesh1835/rajesh-developer",
    demo: "#",
    featured: false,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary mb-2 tracking-wider uppercase">
            My Work
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of projects where I apply backend engineering,
            full-stack development, databases, APIs, and machine learning
            to solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`
                group relative overflow-hidden
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl
                ${
                  project.featured
                    ? "md:col-span-2 lg:col-span-2"
                    : ""
                }
              `}
            >
              {/* Featured indicator */}
              {project.featured && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />
              )}

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>

                    {project.featured && (
                      <span className="text-xs text-primary font-medium mt-1 inline-block">
                        Featured Project
                      </span>
                    )}
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="
                      text-muted-foreground
                      group-hover:text-primary
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                      transition-all
                    "
                  />
                </div>

                <CardDescription className="leading-relaxed mt-3">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="space-y-5">

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    {project.github !== "#" && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={16} className="mr-2" />
                          Code
                        </a>
                      </Button>
                    )}

                    {project.demo !== "#" && (
                      <Button
                        variant="default"
                        size="sm"
                        asChild
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={16} className="mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" asChild>
            <a
              href="https://github.com/rajesh1835"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={18} className="mr-2" />
              View More on GitHub
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
};

export default Projects;