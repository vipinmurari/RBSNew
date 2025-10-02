import { TrendingUp, Users, Award, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

const stats = [
  { icon: Clock, label: "Years of Experience", value: "10+" },
  { icon: Award, label: "Projects Delivered", value: "150+" },
  { icon: Users, label: "Client Satisfaction", value: "98%" },
  { icon: TrendingUp, label: "Team Members", value: "50+" },
];

const features = [
  {
    title: "Enterprise Quality",
    description: "Rigorous testing and quality assurance processes ensure production-ready, scalable solutions.",
  },
  {
    title: "Rapid Delivery",
    description: "Agile methodologies and experienced teams enable faster time-to-market without compromising quality.",
  },
  {
    title: "24/7 Support",
    description: "Dedicated support teams across time zones ensure your systems run smoothly around the clock.",
  },
  {
    title: "Innovation First",
    description: "We leverage the latest technologies and best practices to keep you ahead of the competition.",
  },
];

export default function Stats() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-stats-title">
            Why Choose RBS Systems
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-stats-subtitle">
            Proven track record of delivering exceptional results for businesses worldwide
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card
              key={stat.label}
              className="p-6 text-center hover-elevate transition-all duration-300"
              data-testid={`card-stat-${index}`}
            >
              <stat.icon className="h-8 w-8 text-primary mx-auto mb-4" />
              <div className="text-4xl font-bold mb-2" data-testid={`text-stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </div>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="flex gap-4"
              data-testid={`feature-${index}`}
            >
              <div className="flex-shrink-0 w-2 bg-primary rounded-full" />
              <div>
                <h3 className="text-xl font-semibold mb-2" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
