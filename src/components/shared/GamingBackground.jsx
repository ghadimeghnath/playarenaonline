"use client";

export default function GamingBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">

      {/* Base */}
      <div className="absolute inset-0 bg-[#090040]" />

      {/* Main gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at top left,
              rgba(177, 59, 255, 0.12),
              transparent 35%),
            radial-gradient(circle at bottom right,
              rgba(255, 204, 0, 0.08),
              transparent 40%),
            radial-gradient(circle at center,
              rgba(71, 19, 150, 0.2),
              transparent 70%)
          `,
        }}
      />

      {/* Grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="70"
            height="70"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M70 0H0V70"
              stroke="#B13BFF"
              strokeWidth=".5"
              fill="none"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Hexagons */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#B13BFF" strokeWidth="1" fill="none">

          <polygon points="160,120 185,135 185,165 160,180 135,165 135,135"/>

          <polygon points="1380,180 1405,195 1405,225 1380,240 1355,225 1355,195"/>

          <polygon points="300,820 325,835 325,865 300,880 275,865 275,835"/>

          <polygon points="1520,760 1545,775 1545,805 1520,820 1495,805 1495,775"/>

        </g>
      </svg>

      {/* Soft circuit lines */}

      <svg
        className="absolute inset-0 w-full h-full opacity-[0.1]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M120 220 H500 V320 H850"
          stroke="#FFCC00"
          strokeWidth="1"
          fill="none"
        />

        <path
          d="M1600 550 H1100 V760 H700"
          stroke="#B13BFF"
          strokeWidth="1"
          fill="none"
        />

        <circle cx="500" cy="320" r="3" fill="#FFCC00"/>

        <circle cx="1100" cy="760" r="3" fill="#B13BFF"/>

      </svg>

      {/* Very soft glow */}

      <div className="absolute -top-60 left-1/2 -translate-x-1/2 h-[700px] w-[700px] rounded-full bg-[#B13BFF]/10 blur-[220px]" />

      <div className="absolute bottom-[-250px] left-[-150px] h-[600px] w-[600px] rounded-full bg-[#471396]/20 blur-[220px]" />

      <div className="absolute top-1/3 right-[-200px] h-[500px] w-[500px] rounded-full bg-[#FFCC00]/5 blur-[220px]" />

      {/* Tiny stars */}

      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#B13BFF]/40"
          style={{
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Vignette */}

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle,
              transparent 20%,
              rgba(9,0,64,.55) 60%,
              rgba(9,0,64,.98) 100%)
          `,
        }}
      />

    </div>
  );
}