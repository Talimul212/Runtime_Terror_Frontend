import {
  AcademicCapIcon,
  BookOpenIcon,
  BriefcaseIcon,
  ChartBarSquareIcon,
  DocumentMagnifyingGlassIcon,
  FlagIcon,
  FolderIcon,
  GlobeAltIcon,
  HeartIcon,
  IdentificationIcon,
  LightBulbIcon,
  MapIcon,
  PuzzlePieceIcon,
  Squares2X2Icon,
  StarIcon,
  UserIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";

export const menu = [
  {
    title: null,
    links: [
      { name: "Dashboard", path: "/profile/overview", icon: Squares2X2Icon },
    ],
  },
  {
    title: "Find work",
    links: [
      { name: "My matches", path: "/profile/recommendations", icon: StarIcon },
      { name: "All jobs", path: "/jobs", icon: BriefcaseIcon },
      { name: "Courses", path: "/resources", icon: BookOpenIcon },
    ],
  },
  {
    title: "AI tools",
    links: [
      { name: "Roadmap", path: "/profile/roadmap", icon: MapIcon },
      { name: "Skill gap", path: "/profile/skill-gap", icon: PuzzlePieceIcon },
      {
        name: "CV check",
        path: "/profile/cv-analysis",
        icon: DocumentMagnifyingGlassIcon,
      },
    ],
  },
  {
    title: "My profile",
    links: [
      { name: "My CV", path: "/profile/cv", icon: IdentificationIcon },
      { name: "Details", path: "/profile/details", icon: UserIcon },
      { name: "Skills", path: "/profile/skills", icon: LightBulbIcon },
      { name: "Experience", path: "/profile/experience", icon: FolderIcon },
      { name: "Interests", path: "/profile/career-interests", icon: HeartIcon },
    ],
  },
];

export const adminMenu = [
  {
    title: null,
    links: [
      { name: "Overview", path: "/admin/overview", icon: ChartBarSquareIcon },
      { name: "SDG 8 impact", path: "/admin/impact", icon: GlobeAltIcon },
    ],
  },
  {
    title: "Manage",
    links: [
      { name: "Jobs", path: "/admin/jobs", icon: BriefcaseIcon },
      { name: "Courses", path: "/admin/resources", icon: BookOpenIcon },
      { name: "Users", path: "/admin/users", icon: UsersIcon },
      { name: "Reports", path: "/admin/reports", icon: FlagIcon },
    ],
  },
  {
    title: "My account",
    links: [
      { name: "My dashboard", path: "/profile/overview", icon: Squares2X2Icon },
    ],
  },
];

export const companyMenu = [
  {
    title: null,
    links: [
      { name: "Our jobs", path: "/company/jobs", icon: BriefcaseIcon },
      { name: "All jobs", path: "/jobs", icon: GlobeAltIcon },
    ],
  },
];

/** Things the "New" menu of the access bar can add. */
export const newItems = [
  { name: "Skill", path: "/profile/skills", icon: LightBulbIcon },
  { name: "Project", path: "/profile/experience", icon: FolderIcon },
  {
    name: "CV",
    path: "/profile/cv-analysis",
    icon: DocumentMagnifyingGlassIcon,
  },
  { name: "Roadmap", path: "/profile/roadmap", icon: AcademicCapIcon },
];
