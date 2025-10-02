import { ThemeProvider } from "../ThemeProvider";

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <div className="p-8 min-h-screen">
        <div className="max-w-md mx-auto space-y-4">
          <h2 className="text-2xl font-bold">Theme Provider</h2>
          <p className="text-muted-foreground">
            This provider wraps the application and enables dark/light mode switching.
          </p>
          <p className="text-sm text-muted-foreground">
            Use the theme toggle button in the header to switch themes.
          </p>
        </div>
      </div>
    </ThemeProvider>
  );
}
