export function Overlay() {
  return (
    <div className="pointer-events-none absolute inset-0 z-50">
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]" />
      
      {/* Scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,20,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none" />

      {/* Corner Brackets */}
      <div className="absolute top-8 left-8 h-8 w-8 border-l-2 border-t-2 border-white/30" />
      <div className="absolute top-8 right-8 h-8 w-8 border-r-2 border-t-2 border-white/30" />
      <div className="absolute bottom-8 left-8 h-8 w-8 border-l-2 border-b-2 border-white/30" />
      <div className="absolute bottom-8 right-8 h-8 w-8 border-r-2 border-b-2 border-white/30" />

      {/* HUD Elements */}
      <div className="absolute top-8 left-20 font-mono text-xs tracking-widest text-white/40 uppercase">
        REC • 00:04:23:12
      </div>
      <div className="absolute bottom-8 right-20 font-mono text-xs tracking-widest text-white/40 uppercase">
        AI_VISION_MOD_V.2.4
      </div>

      {/* Center Crosshair - subtle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 opacity-20">
        <div className="absolute top-1/2 left-0 h-[1px] w-full bg-white"></div>
        <div className="absolute left-1/2 top-0 h-full w-[1px] bg-white"></div>
      </div>
    </div>
  );
}
