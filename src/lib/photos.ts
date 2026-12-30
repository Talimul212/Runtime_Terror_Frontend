import type { StaticImageData } from "next/image";
import books from "@/assets/photos/books.jpg";
import call from "@/assets/photos/call.jpg";
import code from "@/assets/photos/code.jpg";
import interview from "@/assets/photos/interview.jpg";
import mentor from "@/assets/photos/mentor.jpg";
import study from "@/assets/photos/study.jpg";
import team from "@/assets/photos/team.jpg";
import workshop from "@/assets/photos/workshop.jpg";
import writing from "@/assets/photos/writing.jpg";

const photos: Record<string, StaticImageData> = {
  Frontend: code,
  Backend: code,
  Mobile: code,
  Programming: code,
  Testing: code,
  Networking: code,
  Data: study,
  "AI/ML": study,
  "AI Training": study,
  Research: books,
  Design: mentor,
  Writing: writing,
  Marketing: writing,
  Support: call,
  Sales: call,
  HR: interview,
  Education: workshop,
  Management: workshop,
};

/** A photo that suits the field of a job */
export const fieldPhoto = (field = "") => photos[field] ?? team;
