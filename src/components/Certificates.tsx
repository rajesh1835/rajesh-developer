import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const certificates = [
  {
    title: "Python Course for Beginners – Mastering the Essentials",
    issuer: "Scaler Topics",
    date: "20 April 2025",
    grade: "Course Completed",
    link: "https://www.scaler.com/topics/"
  },
  {
    title: "Data Engineering Foundation",
    issuer: "L&T EduTech / CollegeConnect Programme",
    date: "Apr 2024 – Aug 2024",
    grade: "First Class, A+",
    link: "https://lntedutech.com/"
  },
  {
    title: "Programming for Data Analytics (Python)",
    issuer: "L&T EduTech / CollegeConnect Programme",
    date: "Nov 2023 – Mar 2024",
    grade: "First Class, B",
    link: "https://lntedutech.com/"
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-xs tracking-widest uppercase mb-2 block">
            Achievements
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Certifications
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional credentials and learning pathways completed
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certificates.map((cert, index) => (
            <Card key={index} className="hover:shadow-card transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between border-border/80 bg-card/70 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 rounded-lg bg-primary/10 w-fit text-primary">
                    <Award size={24} />
                  </div>
                  {cert.grade && (
                    <Badge variant="secondary" className="text-[11px] font-medium bg-primary/10 text-primary border border-primary/20">
                      {cert.grade}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-lg font-bold leading-snug text-foreground">{cert.title}</CardTitle>
                <CardDescription className="text-xs font-semibold text-primary/90 mt-1">{cert.issuer}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-col gap-4">
                <div className="text-xs text-muted-foreground bg-muted/40 p-3 rounded-lg border border-border/40 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span>Issued:</span>
                    <span className="font-medium text-foreground">{cert.date}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Status:</span>
                    <span className="font-medium text-emerald-500 flex items-center gap-1">
                      <CheckCircle size={12} />
                      Verified
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full text-xs hover:bg-primary hover:text-primary-foreground transition-colors" asChild>
                  <a href={cert.link} target="_blank" rel="noopener noreferrer">
                    View Certificate
                    <ExternalLink size={12} className="ml-1.5" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
