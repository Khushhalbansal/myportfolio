import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const SkillsSection = () => {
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
    </SectionWrapper>
  );
};

export default SkillsSection;
