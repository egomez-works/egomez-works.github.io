import profileJson from '../data/profile.json';
import experienceJson from '../data/experience.json';
import skillsJson from '../data/skills.json';
import projectsJson from '../data/projects.json';
import uiJson from '../data/ui.json';

import type {
  ExperienceData,
  ProfileData,
  ProjectsData,
  SkillsData,
  UiData,
} from '../types/portfolio';

export const profile = profileJson as ProfileData;
export const experience = experienceJson as ExperienceData;
export const skills = skillsJson as SkillsData;
export const projects = projectsJson as ProjectsData;
export const ui = uiJson as UiData;
