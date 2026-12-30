import type { User } from "./types";

/** What a complete profile has, and where to fill it in. */
export const profileSteps = (user: User) => [
  {
    done: Boolean(user.education && user.careerTrack && user.experienceLevel),
    name: "Complete your details",
    href: "/profile/details",
  },
  {
    done: Boolean(user.skills?.length),
    name: "Add your skills",
    href: "/profile/skills",
  },
  {
    done: Boolean(user.projects?.length),
    name: "Describe a project",
    href: "/profile/experience",
  },
  {
    done: Boolean(user.careerInterests?.length),
    name: "Add your interests",
    href: "/profile/career-interests",
  },
  {
    done: Boolean(user.cvText),
    name: "Save your CV text",
    href: "/profile/cv-analysis",
  },
];
