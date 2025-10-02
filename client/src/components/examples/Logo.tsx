import Logo from "../Logo";
import { ThemeProvider } from "../ThemeProvider";

export default function LogoExample() {
  return (
    <ThemeProvider>
      <div className="p-8 min-h-screen flex items-center justify-center">
        <div className="space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-2">RBS Systems Logo</h2>
            <p className="text-muted-foreground">Modern and futuristic design</p>
          </div>
          
          <div className="flex flex-col items-center gap-8">
            <div className="p-8 bg-card rounded-lg border">
              <Logo />
            </div>
            
            <div className="p-8 bg-muted rounded-lg">
              <Logo />
            </div>
            
            <div className="p-8 bg-primary/10 rounded-lg">
              <Logo />
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
