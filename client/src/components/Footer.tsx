import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Logo from "./Logo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    toast({
      title: "Subscribed!",
      description: "You'll receive our latest insights and updates.",
    });
    setEmail("");
  };

  const footerLinks = {
    Services: [
      { name: "Custom Software", href: "#services" },
      { name: "Mobile Apps", href: "#services" },
      { name: "AI & ML", href: "#services" },
    ],
    Company: [
      { name: "About Us", href: "#about" },
      { name: "Case Studies", href: "#case-studies" },
      { name: "Careers", href: "#" },
    ],
    Resources: [
      { name: "Blog", href: "#" },
      { name: "Documentation", href: "#" },
      { name: "Support", href: "#" },
    ],
  };

  return (
    <footer className="bg-card border-t">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="mb-4" data-testid="text-footer-brand">
              <Logo />
            </div>
            <p className="text-muted-foreground mb-6" data-testid="text-footer-description">
              Delivering innovative software solutions that drive business transformation across the US and Europe.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-github"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@rbssystems.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4" data-testid={`text-footer-category-${category.toLowerCase()}`}>
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      data-testid={`link-footer-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t pt-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="mb-6 md:mb-0">
              <h4 className="font-semibold mb-2" data-testid="text-newsletter-title">
                Subscribe to our newsletter
              </h4>
              <p className="text-sm text-muted-foreground mb-4" data-testid="text-newsletter-description">
                Get insights on software development trends and best practices
              </p>
              <form onSubmit={handleNewsletter} className="flex gap-2" data-testid="form-newsletter">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="max-w-xs"
                  data-testid="input-newsletter-email"
                />
                <Button type="submit" data-testid="button-newsletter-submit">
                  Subscribe
                </Button>
              </form>
            </div>

            <div className="text-sm text-muted-foreground" data-testid="text-copyright">
              © {new Date().getFullYear()} RBS Systems. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
