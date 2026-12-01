interface HeroBadgeProps {
  text: string;
}

export default function HeroBadge({ text }: HeroBadgeProps) {
  return (
    <p className="px-3 sm:px-4 py-3 sm:py-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl transition-all duration-300 hover:scale-105 hover:border-[#3a3a3a] text-sm sm:text-base text-slate-400">
      {text}
    </p>
  );
}
