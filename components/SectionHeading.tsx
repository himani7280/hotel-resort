import { Reveal, WordReveal } from "./Motion";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  description?: string;
  center?: boolean;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, text, description, center = false, light = false }: SectionHeadingProps) {
  const bodyText = text ?? description;
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`mb-3 sm:mb-4 inline-flex flex-nowrap whitespace-nowrap shrink-0 max-w-full items-center ${
          center ? "justify-center" : "justify-start"
        } gap-2 sm:gap-2.5 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] ${
          light ? "text-[#c59b4b]" : "text-[#14593f]"
        }`}
      >
        <span className="h-px w-3.5 sm:w-6 md:w-8 bg-[#c59b4b] shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap shrink-0">{eyebrow}</span>
        {center && <span className="h-px w-3.5 sm:w-6 md:w-8 bg-[#c59b4b] shrink-0" aria-hidden="true" />}
      </p>
      <h2 className={`font-(family-name:--font-heading) text-2xl font-medium leading-[1.2] sm:text-3xl lg:text-[2.25rem] ${light ? "text-white" : "text-[#09251b]"}`}>
        <WordReveal text={title} />
      </h2>
      {bodyText && <p className={`mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed ${light ? "text-white/75" : "text-[#53685e]"}`}>{bodyText}</p>}
    </Reveal>
  );
}
