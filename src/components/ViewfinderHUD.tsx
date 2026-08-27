import React from 'react';

interface ViewfinderHUDProps {
  className?: string;
  showDetails?: boolean;
}

export const ViewfinderHUD: React.FC<ViewfinderHUDProps> = ({ className = '', showDetails = true }) => {
  return (
    <div className={`pointer-events-none select-none font-mono text-[11px] text-[#F2C94C]/60 tracking-wider ${className}`}>
      {/* Corner Crop Brackets */}
      <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#F2C94C]/40 rounded-tl-[2px]" />
      <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#F2C94C]/40 rounded-tr-[2px]" />
      <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#F2C94C]/40 rounded-bl-[2px]" />
      <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#F2C94C]/40 rounded-br-[2px]" />

      {/* Center crosshair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 opacity-40">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#F2C94C]" />
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#F2C94C]" />
        <div className="absolute inset-0 border border-[#F2C94C] rounded-full scale-125" />
      </div>

      {showDetails && (
        <>
          {/* Top HUD Metadata */}
          <div className="absolute top-6 left-8 flex items-center gap-3">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/40 border border-[#F2C94C]/20 text-[#F2C94C]">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span>REC</span>
            </span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-black/40 border border-white/10 text-neutral-300">
              4K 60P 10-BIT
            </span>
          </div>

          <div className="absolute top-6 right-8 hidden sm:flex items-center gap-3 text-neutral-400">
            <span>S-LOG3 / CINE</span>
            <span className="text-[#F2C94C]">PRO STORE DEMO</span>
          </div>

          {/* Bottom HUD Metadata */}
          <div className="absolute bottom-6 left-8 flex items-center gap-4 text-xs">
            <span className="px-2 py-0.5 rounded bg-black/50 border border-white/10 text-[#F2C94C]">
              F2.8
            </span>
            <span className="px-2 py-0.5 rounded bg-black/50 border border-white/10 text-neutral-300">
              1/250
            </span>
            <span className="px-2 py-0.5 rounded bg-black/50 border border-white/10 text-neutral-300">
              ISO 400
            </span>
            <span className="hidden md:inline-block px-2 py-0.5 rounded bg-black/50 border border-white/10 text-emerald-400">
              ±0.0 EV
            </span>
          </div>

          <div className="absolute bottom-6 right-8 flex items-center gap-2 text-neutral-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] text-neutral-300 uppercase tracking-widest">AF-C EYE TRACKING ACTIVE</span>
          </div>
        </>
      )}
    </div>
  );
};
