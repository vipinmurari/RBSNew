import { Code2, Smartphone, Brain, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Tailored enterprise solutions built with modern technologies to solve your unique business challenges and scale with your growth.",
    technologies: ["React", "Node.js", "Python", ".NET"],
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps that deliver exceptional user experiences on iOS and Android with seamless performance.",
    technologies: ["React Native", "Flutter", "Swift", "Kotlin"],
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Intelligent solutions leveraging machine learning, natural language processing, and computer vision to automate and enhance your operations.",
    technologies: ["TensorFlow", "PyTorch", "OpenAI", "LangChain"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive technology solutions designed to drive innovation and accelerate your digital transformation
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="p-8 hover-elevate transition-all duration-300"
              data-testid={`card-service-${index}`}
            >
              <service.icon className="h-12 w-12 text-primary mb-6" />
              <h3 className="text-2xl font-semibold mb-4" data-testid={`text-service-title-${index}`}>
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6" data-testid={`text-service-description-${index}`}>
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    data-testid={`badge-tech-${tech.toLowerCase()}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                data-testid={`link-learn-more-${index}`}
              >
                Learn more
                <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
