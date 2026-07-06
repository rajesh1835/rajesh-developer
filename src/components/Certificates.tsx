import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const certificates = [
  {
    title: "Deep Learning Specialization",
    issuer: "Coursera & DeepLearning.AI",
    date: "Dec 2024",
    credentialId: "DL-9382-AI",
    link: "https://coursera.org/verify/specialization/deeplearning"
  },
  {
    title: "Google IT Automation with Python",
    issuer: "Coursera & Google",
    date: "Aug 2024",
    credentialId: "GOOG-PY-7729",
    link: "https://coursera.org/verify/professional-cert/google-it-automation"
  },
  {
    title: "Machine Learning (Stanford)",
    issuer: "Coursera & Stanford University",
    date: "June 2024",
    credentialId: "STAN-ML-1835",
    link: "https://coursera.org/verify/machine-learning"
  },
  {
    title: "Python for Data Science",
    issuer: "IBM & Cognitive Class",
    date: "Feb 2024",
    credentialId: "IBM-PYDS-004",
    link: "https://cognitiveclass.ai/courses/python-for-data-science"
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {certificates.map((cert, index) => (
            <Card key={index} className="hover:shadow-card transition-all duration-300 hover:scale-[1.03] flex flex-col justify-between">
              <CardHeader className="pb-4">
                <div className="p-3 rounded-lg bg-primary/10 w-fit mb-3">
                  <Award className="text-primary" size={24} />
                </div>
                <CardTitle className="text-lg font-bold leading-snug">{cert.title}</CardTitle>
                <CardDescription className="text-xs font-semibold text-primary/80 mt-1">{cert.issuer}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-col gap-4">
                <div className="text-xs text-muted-foreground">
                  <div className="flex justify-between mb-1">
                    <span>Issued:</span>
                    <span className="font-medium text-foreground">{cert.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Credential ID:</span>
                    <span className="font-mono text-[10px] text-foreground">{cert.credentialId}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full text-xs" asChild>
                  <a href={cert.link} target="_blank" rel="noopener noreferrer">
                    Verify Credential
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
