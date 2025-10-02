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
            <stop offset="0%" stopColor="hsl(45, 100%, 60%)" />
            <stop offset="100%" stopColor="hsl(35, 95%, 50%)" />
          </linearGradient>
          <linearGradient id="beeBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(45, 100%, 65%)" />
            <stop offset="100%" stopColor="hsl(40, 95%, 55%)" />
          </linearGradient>
        </defs>
        
        {/* Left wing */}
        <ellipse
          cx="12"
          cy="18"
          rx="6"
          ry="8"
          fill="hsl(200, 80%, 80%)"
          opacity="0.6"
          transform="rotate(-20 12 18)"
        />
        
        {/* Right wing */}
        <ellipse
          cx="28"
          cy="18"
          rx="6"
          ry="8"
          fill="hsl(200, 80%, 80%)"
          opacity="0.6"
          transform="rotate(20 28 18)"
        />
        
        {/* Body - oval shape */}
        <ellipse
          cx="20"
          cy="20"
          rx="8"
          ry="11"
          fill="url(#beeBody)"
        />
        
        {/* Black stripes */}
        <ellipse
          cx="20"
          cy="16"
          rx="7"
          ry="2.5"
          fill="hsl(0, 0%, 15%)"
        />
        <ellipse
          cx="20"
          cy="22"
          rx="7"
          ry="2.5"
          fill="hsl(0, 0%, 15%)"
        />
        
        {/* Head */}
        <circle
          cx="20"
          cy="10"
          r="5"
          fill="url(#logoGradient)"
        />
        
        {/* Left antenna */}
        <path
          d="M18 7 Q16 3 15 2"
          stroke="hsl(0, 0%, 15%)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="15" cy="2" r="1.5" fill="hsl(0, 0%, 15%)" />
        
        {/* Right antenna */}
        <path
          d="M22 7 Q24 3 25 2"
          stroke="hsl(0, 0%, 15%)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="25" cy="2" r="1.5" fill="hsl(0, 0%, 15%)" />
        
        {/* Eyes */}
        <circle cx="18" cy="10" r="1.5" fill="hsl(0, 0%, 15%)" />
        <circle cx="22" cy="10" r="1.5" fill="hsl(0, 0%, 15%)" />
        <circle cx="18.5" cy="9.5" r="0.6" fill="white" />
        <circle cx="22.5" cy="9.5" r="0.6" fill="white" />
        
        {/* Smile */}
        <path
          d="M18 12 Q20 13 22 12"
          stroke="hsl(0, 0%, 15%)"
          strokeWidth="0.8"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      
      <div className="flex flex-col leading-tight">
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
          RBS Systems
        </span>
        <span className="text-[10px] text-muted-foreground tracking-wide italic">
          Innovate. Integrate. Elevate
        </span>
      </div>
    </div>
  );
}
