import CTA from "../CTA";
import { ThemeProvider } from "../ThemeProvider";
import { Toaster } from "@/components/ui/toaster";

export default function CTAExample() {
  return (
    <ThemeProvider>
      <CTA />
      <Toaster />
    </ThemeProvider>
  );
}
