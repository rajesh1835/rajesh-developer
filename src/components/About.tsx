import {
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-xs tracking-widest uppercase mb-2 block">
            About Me
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Passionate Full Stack Developer
          </h2>

          <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Building scalable backend systems, modern web applications, and
            user-friendly interfaces while continuously learning new
            technologies.
          </p>

          <div className="w-24 h-1 bg-gradient-button mx-auto mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          {/* About Content */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              Who I Am
            </h3>

            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm a <span className="text-primary font-semibold">Computer Science Engineering graduate</span> specializing in Artificial Intelligence &
              Machine Learning, with a strong passion for
              <span className="text-primary font-semibold">
                {" "}Full Stack Development
              </span>.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              I enjoy building complete web applications—from designing clean,
              responsive user interfaces to developing secure backend services,
              REST APIs, and database-driven systems. My focus is on writing
              clean, maintainable, and scalable code.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My primary tech stack includes Python, Flask, FastAPI, React,
              JavaScript, Tailwind CSS, MySQL, PostgreSQL, and MongoDB. I also
              have academic experience in Machine Learning and Data Analysis,
              which helps me build intelligent, data-driven applications.
            </p>
          </div>

          {/* Skill Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {/* Backend */}
            <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-5 text-center flex flex-col items-center">
                <Server className="w-7 h-7 text-primary mb-3" />

                <span className="text-lg font-bold text-foreground">
                  Backend
                </span>

                <span className="text-xs font-semibold text-primary mt-1">
                  Python Development
                </span>

                <span className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                  Flask • FastAPI
                  <br />
                  REST APIs
                </span>
              </CardContent>
            </Card>

            {/* Frontend */}
            <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-5 text-center flex flex-col items-center">
                <Code2 className="w-7 h-7 text-primary mb-3" />

                <span className="text-lg font-bold text-foreground">
                  Frontend
                </span>

                <span className="text-xs font-semibold text-primary mt-1">
                  Modern UI
                </span>

                <span className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                  React • JavaScript
                  <br />
                  Tailwind CSS
                </span>
              </CardContent>
            </Card>

            {/* Database */}
            <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-5 text-center flex flex-col items-center">
                <Database className="w-7 h-7 text-primary mb-3" />

                <span className="text-lg font-bold text-foreground">
                  Database
                </span>

                <span className="text-xs font-semibold text-primary mt-1">
                  Data Management
                </span>

                <span className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                  MySQL
                  <br />
                  PostgreSQL • MongoDB
                </span>
              </CardContent>
            </Card>

            {/* Tools */}
            <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-5 text-center flex flex-col items-center">
                <Wrench className="w-7 h-7 text-primary mb-3" />

                <span className="text-lg font-bold text-foreground">
                  Tools
                </span>

                <span className="text-xs font-semibold text-primary mt-1">
                  Development
                </span>

                <span className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
                  Git • GitHub
                  <br />
                  Docker • Postman
                </span>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;