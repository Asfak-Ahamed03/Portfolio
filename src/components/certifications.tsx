import { motion } from "framer-motion";

import { certificateIcon } from "../assets";
import { CERTIFICATIONS } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

export const Certifications = () => {
  return (
    <SectionWrapper idName="certifications">
      <div className="bg-black-100 rounded-[20px]">
        <div className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[300px]`}>
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>Courses &amp; achievements</p>
            <h2 className={styles.sectionHeadText}>Certifications.</h2>
          </motion.div>
        </div>

        <div className={`-mt-20 pb-14 ${styles.paddingX} flex flex-wrap gap-7`}>
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.title}
              variants={fadeIn(undefined, "spring", index * 0.5, 0.75)}
              className="bg-black-200 p-10 rounded-3xl xs:w-[320px] w-full"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#915eff]">
                <img src={certificateIcon} alt="" className="h-7 w-7" />
              </div>

              <h3 className="mt-5 text-white font-bold text-[22px]">{cert.title}</h3>
              {cert.grade && (
                <p className="mt-1 font-semibold text-[#915eff]">{cert.grade}</p>
              )}
              <p className="mt-3 text-white tracking-wider text-[16px]">{cert.description}</p>

              <p className="mt-5 text-secondary text-[14px]">
                {cert.issuer} &middot; {cert.year}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
