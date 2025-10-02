import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import mobileImage from "@assets/stock_images/mobile_app_developme_2958ddd9.jpg";
import aiImage from "@assets/stock_images/artificial_intellige_c8a7e723.jpg";
import logisticsImage from "@assets/stock_images/logistics_shipping_t_16d91456.jpg";

const caseStudies = [
  {
    image: mobileImage,
    industry: "FinTech",
    title: "Global Banking Mobile Platform",
    description: "Cross-platform mobile banking application serving 2M+ users across Europe with real-time transactions and biometric security.",
    technologies: ["React Native", "Node.js", "MongoDB"],
    result: "40% increase in user engagement",
  },
  {
    image: aiImage,
    industry: "Healthcare",
    title: "AI-Powered Diagnostic Assistant",
    description: "Machine learning platform that assists medical professionals in analyzing patient data and suggesting treatment plans.",
    technologies: ["Python", "TensorFlow", "AWS"],
    result: "85% diagnostic accuracy improvement",
  },
  {
    image: mobileImage,
    industry: "E-Commerce",
    title: "Omnichannel Retail Solution",
    description: "Custom enterprise software integrating online and offline sales channels with real-time inventory management.",
    technologies: ["React", ".NET", "PostgreSQL"],
    result: "60% reduction in operational costs",
  },
  {
    image: logisticsImage,
    industry: "Logistics",
    title: "Smart Fleet Management System",
    description: "IoT-enabled platform with predictive maintenance and route optimization powered by machine learning algorithms.",
    technologies: ["Flutter", "Python", "Azure"],
    result: "30% fuel cost savings",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 bg-muted/20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-case-studies-title">
            Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-case-studies-subtitle">
            Real results from partnerships with leading organizations across industries
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <Card
              key={study.title}
              className="overflow-hidden hover-elevate transition-all duration-300"
              data-testid={`card-case-study-${index}`}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover"
                  data-testid={`img-case-study-${index}`}
                />
              </div>
              <div className="p-6">
                <Badge className="mb-3" data-testid={`badge-industry-${index}`}>
                  {study.industry}
                </Badge>
                <h3 className="text-xl font-semibold mb-2" data-testid={`text-case-study-title-${index}`}>
                  {study.title}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`text-case-study-description-${index}`}>
                  {study.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium rounded bg-secondary text-secondary-foreground"
                      data-testid={`badge-case-tech-${tech.toLowerCase()}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm font-semibold text-chart-2" data-testid={`text-case-result-${index}`}>
                    {study.result}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
