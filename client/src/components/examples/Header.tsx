import Header from "../Header";
import { ThemeProvider } from "../ThemeProvider";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Header />
        <div className="p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Header Component</h2>
          <p className="text-muted-foreground">
            Sticky navigation with mobile menu, theme toggle, and CTA button.
            Try clicking the menu button on mobile or toggle the theme.
          </p>
        </div>
      </div>
    </ThemeProvider>
  );
}
