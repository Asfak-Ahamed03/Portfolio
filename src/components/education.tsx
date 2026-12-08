import { EDUCATION } from "../constants";
import TimelineSection from "./timeline";

export const Education = () => (
  <TimelineSection
    idName="education"
    subtitle="Where I have studied"
    title="Education."
    entries={EDUCATION}
  />
);
