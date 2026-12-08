import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";

import { github, preview } from "../assets";
import { PROJECTS, type Project } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { cn } from "../utils/lib";
import { fadeIn, textVariant } from "../utils/motion";

type ProjectCardProps = Project & {
  index: number;
  enableTilt: boolean;
};

const cardClassName = "bg-tertiary p-5 rounded-2xl sm:w-90 w-full";

// Colours cycled across a project's tags
const TAG_COLORS = [
  "blue-text-gradient",
  "green-text-gradient",
  "pink-text-gradient",
  "orange-text-gradient",
];

const IconLink = ({
  href,
  label,
  icon,
  className,
}: {
  href: string;
  label: string;
  icon: string;
  className?: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer noopener"
    aria-label={label}
    title={label}
    className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
  >
    <img src={icon} alt="" className={cn("object-contain", className)} />
  </a>
);

// Project Card
const ProjectCard = ({
  index,
  name,
  date,
  description,
  tags,
  image,
  source_code_link,
  live_site_link,
  enableTilt,
}: ProjectCardProps) => {
  const content = (
    <>
      <div className="relative w-full h-57.5">
        <img src={image} alt={name} className="w-full h-full object-cover rounded-2xl" />

        {/* Links (only shown when a link is set) */}
        <div className="absolute inset-0 flex justify-end gap-2 m-3 pointer-events-none [&>*]:pointer-events-auto">
          {live_site_link && (
            <IconLink href={live_site_link} label="Live site" icon={preview} className="w-2/3 h-2/3" />
          )}
          {source_code_link && (
            <IconLink
              href={source_code_link}
              label="Source code on GitHub"
              icon={github}
              className="w-1/2 h-1/2"
            />
          )}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-secondary text-[13px] uppercase tracking-wider">{date}</p>
        <h3 className="mt-1 text-white font-bold text-[24px]">{name}</h3>
        <p className="mt-2 text-secondary text-[14px]">{description}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag, tagIdx) => (
          <p key={tag} className={cn(TAG_COLORS[tagIdx % TAG_COLORS.length], "text-[14px]")}>
            #{tag}
          </p>
        ))}
      </div>
    </>
  );

  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      {enableTilt ? (
        <Tilt
          tiltMaxAngleX={12}
          tiltMaxAngleY={12}
          scale={1}
          transitionSpeed={450}
          className={cardClassName}
        >
          {content}
        </Tilt>
      ) : (
        <div className={cardClassName}>{content}</div>
      )}
    </motion.div>
  );
};

// Works
export const Works = () => {
  const [enableTilt, setEnableTilt] = useState(
    () => window.matchMedia("(min-width: 768px)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const update = () => setEnableTilt(mediaQuery.matches);

    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <SectionWrapper idName="projects">
      <>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>My Work</p>
          <h2 className={styles.sectionHeadText}>Projects.</h2>
        </motion.div>

        <div className="w-full flex">
          <motion.p
            variants={fadeIn(undefined, undefined, 0.1, 1)}
            className="mt-3 text-secondary text-[17px] max-w-3xl leading-7.5"
          >
            Here are some of the projects I have built during my studies and
            internship. They cover full-stack web applications, a Flutter mobile
            app, database-driven Java applications and data analysis with
            Python, and each one reflects what I learned while building it.
          </motion.p>
        </div>

        <div className="mt-20 flex flex-wrap gap-7">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} index={i} enableTilt={enableTilt} {...project} />
          ))}
        </div>
      </>
    </SectionWrapper>
  );
};
