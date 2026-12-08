import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "react-vertical-timeline-component/style.min.css";

import type { TimelineEntry } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const TimelineCard = ({ entry }: { entry: TimelineEntry }) => (
  <VerticalTimelineElement
    contentStyle={{ background: "#1d1836", color: "#fff" }}
    contentArrowStyle={{ borderRight: "7px solid #232631" }}
    date={entry.date}
    iconStyle={{ background: entry.iconBg }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
        <img
          src={entry.icon}
          alt={entry.organization}
          className="w-[60%] h-[60%] object-contain"
        />
      </div>
    }
  >
    <div>
      <h3 className="text-white text-[24px] font-bold">{entry.title}</h3>
      <p className="text-secondary text-[16px] font-semibold" style={{ margin: 0 }}>
        {entry.organization}
      </p>
    </div>

    <ul className="mt-5 list-disc ml-5 space-y-2">
      {entry.points.map((point) => (
        <li key={point} className="text-white-100 text-[14px] pl-1 tracking-wider">
          {point}
        </li>
      ))}
    </ul>
  </VerticalTimelineElement>
);

type TimelineSectionProps = {
  idName: string;
  subtitle: string;
  title: string;
  entries: TimelineEntry[];
};

const TimelineSection = ({ idName, subtitle, title, entries }: TimelineSectionProps) => (
  <SectionWrapper idName={idName}>
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>{subtitle}</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>{title}</h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <VerticalTimeline>
          {entries.map((entry) => (
            <TimelineCard key={`${entry.title}-${entry.date}`} entry={entry} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  </SectionWrapper>
);

export default TimelineSection;
