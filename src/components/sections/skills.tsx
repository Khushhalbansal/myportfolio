import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILLS } from "@/data/constants";

const SkillsSection = () => {
  const skillLabels = Object.values(SKILLS)
    .map((s) => s.label)
    .filter(Boolean);

  return (
    <SectionWrapper
      id="skills"
      className="w-full min-h-[85dvh] md:h-[150dvh] pt-16 md:pt-0 pointer-events-none"
    >
      <SectionHeader
        id="skills"
        title="Tech Stack"
        desc="(hint: press or tap a key)"
        className="mb-48 md:mb-96"
      />
      <div className="sr-only">
        <p>
          Skills and technologies used by Khushhal Bansal (Khushhal Kumar
          Bansal): {skillLabels.join(", ")}.
        </p>
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
