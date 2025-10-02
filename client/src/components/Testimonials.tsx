import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";
import client1 from "@assets/stock_images/professional_busines_87d66ea3.jpg";
import client2 from "@assets/stock_images/professional_busines_20c7d667.jpg";
import client3 from "@assets/stock_images/professional_busines_19113057.jpg";

const testimonials = [
  {
    quote: "RBS Systems transformed our legacy infrastructure into a modern, cloud-native platform. Their expertise in both custom software and AI integration exceeded our expectations.",
    author: "Sarah Mitchell",
    role: "CTO, TechCorp Europe",
    company: "TechCorp",
    image: client1,
  },
  {
    quote: "The mobile application they developed has been a game-changer for our business. The attention to detail and user experience is outstanding.",
    author: "James Anderson",
    role: "Product Director, FinanceFlow",
    company: "FinanceFlow",
    image: client2,
  },
  {
    quote: "Working with RBS Systems felt like having an extended team. Their agile approach and transparent communication made the entire process smooth and efficient.",
    author: "Maria Rodriguez",
    role: "VP of Engineering, HealthTech Solutions",
    company: "HealthTech",
    image: client3,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-muted/20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-testimonials-title">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-testimonials-subtitle">
            Trusted by industry leaders across the US and Europe
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.author}
              className="p-6 hover-elevate transition-all duration-300"
              data-testid={`card-testimonial-${index}`}
            >
              <Quote className="h-10 w-10 text-primary mb-4" />
              <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`text-testimonial-quote-${index}`}>
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <Avatar data-testid={`avatar-testimonial-${index}`}>
                  <AvatarImage src={testimonial.image} alt={testimonial.author} />
                  <AvatarFallback>{testimonial.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold" data-testid={`text-testimonial-author-${index}`}>
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${index}`}>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
