import Image from "next/image";

// Real TradeFlow dashboard, captured from the repo's recorded demo run.
export function TradeflowScreen() {
  return (
    <div className="relative h-full w-full bg-[#e8edf6]">
      <Image
        src="/images/tradeflow/stage-3.webp"
        alt="TradeFlow dashboard with 1,000 unique trades stored, consumer lag at 0, and price and volume charts"
        fill
        sizes="(min-width: 1024px) 900px, 100vw"
        className="object-cover object-top"
      />
      <span className="absolute left-4 top-[480px] rounded-md bg-black/[0.06] px-2 py-1 font-mono text-[11px] font-medium text-black/60">
        Real dashboard, synthetic trades
      </span>
    </div>
  );
}
