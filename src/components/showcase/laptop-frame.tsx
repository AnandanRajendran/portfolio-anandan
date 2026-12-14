// Laptop shell around a 16:10 screen. Pure layout, no motion.
export function LaptopFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full">
      <div className="relative rounded-[1.4rem] border border-white/10 bg-[#0c0c0e] p-[1.4%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
        <span className="absolute left-1/2 top-[0.55%] z-10 h-[1.6%] w-[11%] -translate-x-1/2 rounded-b-md bg-[#0c0c0e]" aria-hidden />
        <div className="relative overflow-hidden rounded-[0.7rem] bg-black">{children}</div>
      </div>
      <div className="relative mx-[-4%] h-[14px] rounded-b-[18px] bg-gradient-to-b from-[#3a3a40] to-[#1b1b1f] sm:h-[18px]" aria-hidden>
        <span className="absolute left-1/2 top-0 h-[5px] w-[14%] -translate-x-1/2 rounded-b-md bg-[#141416]" />
      </div>
    </div>
  );
}
