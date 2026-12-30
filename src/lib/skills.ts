/** "Node.js" and "node js" are the same skill. The backend uses the same rule (utils/match.ts). */
export const sameSkillKey = (skill: string) =>
  skill.toLowerCase().replace(/[\s._-]+/g, "");
