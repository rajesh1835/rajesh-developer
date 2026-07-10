import { GraduationCap, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const education = [
  {
    degree: "B.Tech – Computer Science Engineering (AI&ML)",
    institution: "Sri Venkateswara College of Engineering and Technology, Chittoor",
    duration: "Nov 2022 – July 2026",
    grade: "CGPA: 8.6",
    status: "completed"
  },
  {
    degree: "Intermediate – MPC",
    institution: "Sri Chaitanya Junior College, Tirupathi",
    duration: "Jun 2020 – Apr 2022",
    grade: "Percentage: 88.83%",
    status: "completed"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Vivekanada EM High School",
    duration: "July 2019 – Apr 2020",
    grade: "Percentage: 92.50%",
    status: "completed"
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-xs tracking-widest uppercase mb-2 block">
            My Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Education
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Academic qualifications and Educational background
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <Card key={index} className="bg-gradient-card border-0 shadow-soft hover:shadow-card hover:scale-[1.02] transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-3 h-3 rounded-full mt-2 bg-secondary"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap className="w-5 h-5 text-primary" />
                      <span className="text-xs px-2 py-1 rounded-full bg-secondary/10 text-secondary">
                        Completed
                      </span>
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">{edu.degree}</h4>
                    <p className="text-muted-foreground text-sm mb-2">{edu.institution}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                        <Calendar size={14} />
                        <span>{edu.duration}</span>
                      </div>
                      <span className="text-sm font-medium text-primary">{edu.grade}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
