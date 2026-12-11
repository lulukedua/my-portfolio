import { AccentTone } from "@/types/about";
import { ExperienceItem } from "@/types/experience";

interface ExperienceDeckCardProps {
  item: ExperienceItem;
}

const CARD_SURFACE_MAP: Record<AccentTone, string> = {
  green: "from-[#5DE101] via-[#B4F884] to-[#F7FFF2]",
  blue: "from-[#6CAAFF] via-[#B6D7FF] to-[#F5FAFF]",
  purple: "from-[#AC86FF] via-[#D7C4FF] to-[#FAF7FF]",
  pink: "from-[#FF5DFF] via-[#FFB5FF] to-[#FFF6FF]",
  yellow: "from-[#F6FF02] via-[#FAFF8F] to-[#FFFFF5]",
};

export function ExperienceDeckCard({ item }: ExperienceDeckCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-[28px] border-[2.5px] border-[#1E1B38] bg-gradient-to-br ${CARD_SURFACE_MAP[item.accent]} p-6 shadow-[5px_7px_0px_#1E1B38] transition-transform duration-200 hover:-translate-y-1`}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-[#1E1B38] sm:text-2xl">
              {item.role}
            </h3>
            <p className="mt-0.5 font-serif text-lg font-bold italic text-[#1E1B38]/90">
              {item.organization}
            </p>
          </div>

          <span className="rounded-full border-[1.5px] border-[#1E1B38] bg-white/95 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1E1B38]">
            {item.period}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#1E1B38]/85 sm:text-[15px]">
          {item.summary}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#1E1B38]/80 bg-white/85 px-3 py-1 font-mono text-[11px] font-semibold text-[#1E1B38]"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}