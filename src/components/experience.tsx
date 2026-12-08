import { EXPERIENCES } from "../constants";
import TimelineSection from "./timeline";

export const Experience = () => (
  <TimelineSection
    idName="experience"
    subtitle="What I have done so far"
    title="Experience & Leadership."
    entries={EXPERIENCES}
  />
);
