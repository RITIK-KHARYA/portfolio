import { CardShell } from "./cardshell";

export function HomeExperienceCard() {
  return (
    <CardShell className="bg-gradient-to-br from-[#9b5631] via-[#b1653b] to-[#7b3f22] relative overflow-hidden">
      {/* 3D Edge highlights - top brighter, bottom darker for depth */}
      <div className="absolute inset-0 rounded-[34px] pointer-events-none overflow-hidden">
        {/* Top edge glow - stronger highlight */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/35 to-transparent blur-[1px]" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        {/* Bottom edge shadow - darker for depth */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-black/20 to-transparent blur-[1px]" />
      </div>

      {/* Inner depth shadow */}
      <div className="absolute inset-[2px] rounded-[32px] shadow-[inset_0_2px_8px_rgba(0,0,0,0.3),inset_0_-1px_4px_rgba(255,255,255,0.1)] pointer-events-none" />

      {/* Enhanced wood texture - vertical grain with variation */}
      <div 
        className="absolute inset-0 opacity-[0.18]" 
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, 
              rgba(255,255,255,0.08) 0px, 
              transparent 0.5px, 
              transparent 3px, 
              rgba(255,255,255,0.04) 3px, 
              transparent 4px,
              rgba(255,255,255,0.06) 4px,
              transparent 6px
            )
          `,
          backgroundSize: '6px 100%'
        }}
      />

      {/* Subtle radial gradient for lighting */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.05) 100%)'
        }}
      />

      <div className="relative z-10 h-full px-8 py-10 text-[#f4e9dc] flex flex-col">
        {/* Top section with lines */}
        <div className="flex flex-col items-center">
          {/* Top horizontal line */}
      
          
   
          
          {/* Bottom horizontal line - extends further right */}
          <div className="w-[120%] h-[1px] bg-[#f4e9dc]/40 mt-3 -mr-[20%] shadow-[0_1px_1px_rgba(0,0,0,0.2)]" />
        </div>

        {/* Main title - each word on separate line with better contrast */}
        <h1 className="mt-6 text-2xl leading-[1.05] font-semibold font-sans text-[#f4e9dc] drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
         <span>KeizerWorks</span>
        </h1>

        <div className="flex-1" />

        {/* Bottom section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Enhanced pearlescent orb/pearl */}
            <div className="relative h-10 w-10 rounded-full">
              {/* Outer ambient glow */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-white/30 via-white/10 to-transparent blur-md opacity-60" />
              {/* Main sphere with pearlescent effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/35 via-white/12 to-transparent backdrop-blur-sm" />
              {/* Inner depth */}
              <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-transparent via-white/5 to-black/20" />
              {/* Top highlight - stronger */}
              <div className="absolute top-[5px] left-[7px] h-3 w-3 rounded-full bg-white/60 blur-[2px]" />
              <div className="absolute top-[6px] left-[8px] h-2 w-2 rounded-full bg-white/80 blur-[1px]" />
              {/* Subtle bottom shadow */}
              <div className="absolute bottom-[2px] right-[3px] h-4 w-4 rounded-full bg-black/15 blur-sm" />
            </div>
            
            <div className="text-sm font-sans">
              <p className="font-medium text-[#f4e9dc] drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">Chris Berge</p>
              <p className="opacity-75 text-xs text-[#f4e9dc]">01 of 05</p>
            </div>
          </div>

          {/* Right arrow */}
          <span className="text-xl opacity-85 font-sans drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">→</span>
        </div>
      </div>
    </CardShell>
  );
}



export function AnalyticsCard() {
  const bars = [
    "bg-blue-500",
    "bg-orange-400",
    "bg-cyan-400",
    "bg-red-400",
    "bg-purple-400",
    "bg-orange-500",
    "bg-blue-400",
  ];

  return (
    <CardShell className="bg-gradient-to-b from-[#1b1e24] to-[#121417]">
      <div className="relative z-10 h-full px-8 py-8 text-white flex flex-col">

        <div className="flex justify-between items-start">
          {/* <div>
            <p className="text-4xl font-semibold">2.6k</p>
            <p className="text-sm opacity-60">Users watched today</p>
          </div>
          <span className="text-green-400 text-sm">▲ 6.2%</span> */}
          <span>Plura.Ai</span>
        </div>

        <div className="mt-10 flex items-end justify-between h-48">
          {/* {bars.map((c, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className={`w-3 rounded-full ${c}`} style={{ height: 60 + i * 12 }} />
              <span className="text-xs opacity-40">
                {"MTWTFSS"[i]}
              </span>
            </div>
          ))} */}
        </div>

        <div className="mt-auto flex justify-between items-center opacity-70">
          <span>Reports</span>
          <span>→</span>
        </div>
      </div>
    </CardShell>
  );
}


export function InsightCard() {
  return (
    <CardShell className="bg-gradient-to-br from-[#262a33] to-[#14161b] text-white">
      <div className="h-full p-8 flex flex-col">
        <span className="text-xs tracking-widest opacity-50">AI INSIGHTS</span>

        <h2 className="mt-4 text-2xl font-semibold leading-tight">
        YouthSpire
        </h2>

        <p className="mt-4 text-sm opacity-60">
        A community platform tailored for young individuals passionate about Web3 and Blockchain technologies.
        </p>

        <div className="mt-auto flex justify-between opacity-70">
          <span>Summary</span>
          <span>→</span>
        </div>
      </div>
    </CardShell>
  );
}
