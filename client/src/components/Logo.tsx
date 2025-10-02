export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(217, 91%, 60%)" />
            <stop offset="100%" stopColor="hsl(142, 76%, 50%)" />
          </linearGradient>
        </defs>
        
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="8"
          stroke="url(#logoGradient)"
          strokeWidth="2"
          fill="none"
        />
        
        <path
          d="M12 12 L20 12 L20 16 L16 16 L16 20 L20 20 L20 24 L12 24 Z"
          fill="url(#logoGradient)"
        />
        
        <rect
          x="24"
          y="12"
          width="4"
          height="12"
          fill="url(#logoGradient)"
          rx="2"
        />
        
        <path
          d="M12 28 L16 28 L20 20 L24 28 L28 28"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      
      <div className="flex flex-col leading-tight">
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
          RBS Systems
        </span>
        <span className="text-[10px] text-muted-foreground tracking-wider uppercase">
          Technology Solutions
        </span>
      </div>
    </div>
  );
}
