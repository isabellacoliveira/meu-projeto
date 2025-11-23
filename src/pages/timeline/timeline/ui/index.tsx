import "./styles.css";
import { ProfessionalTimeline } from "../../profissional/ui";
import { ItauTimeline } from "../../itau/ui";
import { AcademicTimeline } from "../../academic/ui";

export function Timeline() {
  return (
    <>
      <ProfessionalTimeline />
      <ItauTimeline />
      <AcademicTimeline />
    </>
  );
}
