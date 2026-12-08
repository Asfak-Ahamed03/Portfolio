import { motion } from "framer-motion";

import { BallCanvas } from "./canvas";
import { SKILL_GROUPS, TECHNOLOGIES } from "../constants";
import { SectionWrapper } from "../hoc";
import { useInView } from "../hooks/use-in-view";
import { useLimitedWebGL } from "../hooks/use-limited-webgl";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { fadeIn, textVariant } from "../utils/motion";

type TechBallProps = {
  name: string;
  icon: string;
};

// Flat (non-WebGL) ball used on phones / while off-screen
const TechBall = ({ name, icon }: TechBallProps) => (
  <div className="w-28 h-28 flex items-center justify-center">
    <div
      className="relative w-24 h-24 rounded-full flex items-center justify-center"
      style={{
        background:
          "radial-gradient(circle at 32% 28%, #efe6d4 0%, #ddd0b8 52%, #c4b49a 100%)",
        boxShadow: [
          "inset 5px 5px 12px rgba(255, 248, 235, 0.28)",
          "inset -8px -10px 16px rgba(55, 42, 28, 0.22)",
          "0 12px 20px -8px rgba(0, 0, 0, 0.4)",
        ].join(", "),
      }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-3 left-5 h-5 w-7 rounded-full bg-[#f5efe3]/25 blur-[2px]"
      />
      <img src={icon} alt={name} className="relative z-10 w-12 h-12 object-contain" />
    </div>
  </div>
);

export const Tech = () => {
  const { ref, isInView } = useInView();
  const limitedWebGL = useLimitedWebGL();
  const use3DBalls = isInView && !limitedWebGL;

  return (
    <SectionWrapper idName="skills">
      <>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>What I work with</p>
          <h2 className={styles.sectionHeadText}>Skills.</h2>
        </motion.div>

        {/* 3D balls */}
        <div ref={ref} className="mt-12 flex flex-row flex-wrap justify-center gap-10">
          {TECHNOLOGIES.map((technology) => (
            <div
              className="w-28 h-28"
              key={technology.name}
              role="img"
              aria-label={technology.name}
              title={technology.name}
            >
              {use3DBalls ? (
                <BallCanvas icon={technology.icon} />
              ) : (
                <TechBall name={technology.name} icon={technology.icon} />
              )}
            </div>
          ))}
        </div>

        {/* Full skill list from the CV */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              variants={fadeIn("up", "spring", 0.1 * i, 0.75)}
              className={cn(
                "bg-tertiary rounded-2xl p-6",
                i === SKILL_GROUPS.length - 1 &&
                  SKILL_GROUPS.length % 2 === 1 &&
                  "sm:col-span-2",
              )}
            >
              <h3 className="text-white text-[18px] font-bold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[#915eff]/40 bg-primary/60 px-3 py-1 text-[14px] text-white-100"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
