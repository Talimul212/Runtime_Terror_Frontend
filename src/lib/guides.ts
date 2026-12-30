import type { StaticImageData } from "next/image";
import call from "@/assets/photos/call.jpg";
import code from "@/assets/photos/code.jpg";
import interview from "@/assets/photos/interview.jpg";
import resume from "@/assets/photos/resume.jpg";
import study from "@/assets/photos/study.jpg";
import writing from "@/assets/photos/writing.jpg";
import { guidesBn } from "./guides.bn";
import type { Lang } from "./i18n/translate";

export interface Guide {
  slug: string;
  title: string;
  summary: string;
  sections: { heading: string; points: string[] }[];
}

/** Cover of each guide */
export const guidePhotos: Record<string, StaticImageData> = {
  "first-cv-without-experience": resume,
  "close-a-skill-gap": study,
  "first-job-interview": interview,
  "find-a-remote-job": call,
  "linkedin-for-beginners": code,
  "avoid-job-scams": writing,
};

/**
 * Career guides. To publish a new page, add an object here, a photo above
 * and the Bangla text in guides.bn.ts (same slug).
 */
const guides: Guide[] = [
  {
    slug: "first-cv-without-experience",
    title: "How to write your first CV without work experience",
    summary:
      "What to put in a CV when you have never had a job: projects, skills and results.",
    sections: [
      {
        heading: "Put projects where experience would go",
        points: [
          "Use class projects, volunteer work, club work and things you built for yourself.",
          "For each one, write what you made, which tools you used and what came out of it.",
          "Add a link if somebody can see it: GitHub, Behance or a shared document.",
        ],
      },
      {
        heading: "Write skills an employer can check",
        points: [
          "Write “Excel: pivot tables and lookup formulas”, not “computer skills”.",
          "List only skills you can talk about for two minutes.",
          "Use the same words as the job listing when they are true for you.",
        ],
      },
      {
        heading: "Keep it easy to read",
        points: [
          "One page is enough for a first CV.",
          "Save it as a PDF, with your name in the file name.",
          "Ask one other person to read it before you send it.",
        ],
      },
    ],
  },
  {
    slug: "close-a-skill-gap",
    title: "How to close a skill gap for the job you want",
    summary:
      "Find out which skills you are missing, choose one, and learn it with a small project.",
    sections: [
      {
        heading: "Find the gap",
        points: [
          "Open five listings for the same kind of job.",
          "Write down every skill they ask for, and count how often each one appears.",
          "The skill you do not have that appears most often comes first.",
        ],
      },
      {
        heading: "Learn one skill at a time",
        points: [
          "Choose one course and finish it before you start another.",
          "Study at fixed times. Five hours each week for a month is a real start.",
          "Take notes in your own words.",
        ],
      },
      {
        heading: "Prove it with a project",
        points: [
          "Build something small that uses the new skill, even if it is simple.",
          "Add the project and the skill to your profile.",
          "Start to apply when you have most of the skills. You do not need all of them.",
        ],
      },
    ],
  },
  {
    slug: "first-job-interview",
    title: "How to prepare for your first job interview",
    summary:
      "What to read, practise and ask, so that you walk in calm and ready.",
    sections: [
      {
        heading: "The day before",
        points: [
          "Read the job ad again and mark the three most important skills.",
          "For each one, prepare a short story: the problem, what you did, the result.",
          "Read the website of the company until you can say in one sentence what it does.",
        ],
      },
      {
        heading: "Questions that almost always come",
        points: [
          "“Tell me about yourself.” Say what you study, what you can do and why you want this job. One minute is enough.",
          "“Tell me about a problem you solved.” Take one of your three stories.",
          "“What are you weak at?” Name something real, and say what you do to get better at it.",
        ],
      },
      {
        heading: "In an online interview",
        points: [
          "Test the camera, the sound and the internet one hour before.",
          "Keep a phone with mobile data ready, in case the power or Wi-Fi goes.",
          "Sit with the light in front of you, and look at the camera when you speak.",
        ],
      },
      {
        heading: "Before you leave",
        points: [
          "Ask one or two questions, such as “What would I work on in the first month?”",
          "Ask when you will hear from them.",
          "Send a short thank-you message on the same day.",
        ],
      },
    ],
  },
  {
    slug: "find-a-remote-job",
    title: "How to get a remote job from Bangladesh",
    summary:
      "Time zones, English, payment and proof of work: what companies abroad look at.",
    sections: [
      {
        heading: "Choose jobs that you can really get",
        points: [
          "Check in the ad if the job is open to people in Bangladesh or worldwide.",
          "Look at the working hours. Some companies want a few hours that overlap with their own day.",
          "Start with internships, freelance work and jobs for freshers.",
        ],
      },
      {
        heading: "Show that you can work alone",
        points: [
          "Put two or three projects online that people can open and try.",
          "Write clearly. In a remote team, most of the work is done in writing.",
          "Tell them about your computer, your internet and your backup when the power goes.",
        ],
      },
      {
        heading: "Talk about money safely",
        points: [
          "Ask before you start: how much, in which currency, how often and by which method.",
          "Get the agreement in writing.",
          "Never pay for a job, a test or a training kit.",
        ],
      },
    ],
  },
  {
    slug: "linkedin-for-beginners",
    title: "How to build a LinkedIn profile that recruiters find",
    summary:
      "A clear headline, real projects and a few messages each week do most of the work.",
    sections: [
      {
        heading: "Fill in the important parts",
        points: [
          "Use a clear photo of your face with a simple background.",
          "Write a headline with your skill and your goal, such as “React developer looking for a first job”.",
          "Add your projects with links, and the skills you used.",
        ],
      },
      {
        heading: "Be easy to find",
        points: [
          "Use the words from job ads in your headline and summary, when they are true for you.",
          "Switch on “Open to work” and choose the kind of job you want.",
          "Add classmates, teachers and people you met at events.",
        ],
      },
      {
        heading: "Do a little every week",
        points: [
          "Share one thing you learned or built.",
          "Write a short, polite message to two people who do the job you want. Ask one question.",
          "Apply for new jobs early. Many ads get most of their applications in the first days.",
        ],
      },
    ],
  },
  {
    slug: "avoid-job-scams",
    title: "How to recognise a fake job offer",
    summary:
      "Warning signs of a job scam, and what to check before you send documents or money.",
    sections: [
      {
        heading: "Warning signs",
        points: [
          "They ask you to pay for training, a form, an ID card or a uniform.",
          "They offer you the job without an interview.",
          "The pay is much higher than for similar jobs.",
          "They write only from a personal account and push you to decide today.",
        ],
      },
      {
        heading: "What to check",
        points: [
          "Find the company website yourself. Do not use the link in the message.",
          "Look for the same job on the company’s own site or page.",
          "Call the office number from the website and ask about the offer.",
        ],
      },
      {
        heading: "Protect yourself",
        points: [
          "Never share a bank PIN, a mobile banking PIN or a one-time code.",
          "Send a copy of your national ID only after you have checked the company.",
          "If something feels wrong, stop answering and tell someone you trust.",
        ],
      },
    ],
  },
];

export const getGuides = (lang: Lang) => (lang === "bn" ? guidesBn : guides);

const WORDS_PER_MINUTE = 150;

export const readingMinutes = ({ sections }: Guide) =>
  Math.max(
    1,
    Math.round(
      sections.flatMap(({ points }) => points.join(" ").split(" ")).length /
        WORDS_PER_MINUTE,
    ),
  );
