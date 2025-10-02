import Footer from "../Footer";
import { ThemeProvider } from "../ThemeProvider";
import { Toaster } from "@/components/ui/toaster";

export default function FooterExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <div className="flex-1" />
        <Footer />
      </div>
      <Toaster />
    </ThemeProvider>
  );
}
