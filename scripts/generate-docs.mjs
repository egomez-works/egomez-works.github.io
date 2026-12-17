import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'src', 'data');
const publicDir = path.join(rootDir, 'public');

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
};

const HEADINGS = {
  en: {
    summary: 'Executive Summary',
    skills: 'Core Skills',
    experience: 'Experience',
    projects: 'Selected Projects',
    education: 'Education',
    certifications: 'Certifications',
    fieldSkills: 'Field Operations & Hands-On Equipment',
    languages: 'Languages',
    contact: 'Contact & Links',
    present: 'Present',
    impact: 'Impact',
    stack: 'Stack',
    location: 'Location',
    availability: 'Availability',
    website: 'Website',
    email: 'Email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    source: 'Source',
    demo: 'Demo',
    generatedNote: 'Generated automatically from structured JSON data.',
  },
  es: {
    summary: 'Resumen Ejecutivo',
    skills: 'Habilidades Clave',
    experience: 'Experiencia Profesional',
    projects: 'Proyectos Destacados',
    education: 'Educación',
    certifications: 'Certificaciones',
    fieldSkills: 'Operaciones en Campo y Equipamiento Práctico',
    languages: 'Idiomas',
    contact: 'Contacto y Enlaces',
    present: 'Presente',
    impact: 'Impacto',
    stack: 'Tecnologías',
    location: 'Ubicación',
    availability: 'Disponibilidad',
    website: 'Sitio web',
    email: 'Correo',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    source: 'Código',
    demo: 'Demo',
    generatedNote: 'Generado automáticamente desde archivos JSON estructurados.',
  },
};

function readJson(filename) {
  const filePath = path.join(dataDir, filename);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function t(field, locale) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  if (locale === 'es' && typeof field.es === 'string' && field.es.trim().length > 0) {
    return field.es.trim();
  }
  return (field.en ?? '').trim();
}

function tList(field, locale) {
  if (!field) return [];
  if (Array.isArray(field)) return field;
  if (locale === 'es' && Array.isArray(field.es) && field.es.length > 0) {
    return field.es;
  }
  return Array.isArray(field.en) ? field.en : [];
}

function formatYearMonth(dateStr, locale) {
  if (!dateStr) return HEADINGS[locale].present;
  const [year, monthStr] = dateStr.split('-');
  const idx = Number(monthStr) - 1;
  if (!year || Number.isNaN(idx) || idx < 0 || idx > 11) {
    return dateStr;
  }
  return `${MONTHS[locale][idx]} ${year}`;
}

function formatRange(startDate, endDate, locale) {
  return `${formatYearMonth(startDate, locale)} – ${formatYearMonth(endDate, locale)}`;
}

function buildCvMarkdown(locale, { profile, experience, skills, projects }) {
  const h = HEADINGS[locale];
  const baseUrl = profile.siteUrl.replace(/\/+$/, '');
  const lines = [];

  lines.push(`# ${profile.name} — ${t(profile.role, locale)}`);
  lines.push('');
  lines.push(`> ${t(profile.tagline, locale)}`);
  lines.push('');
  lines.push(`- **${h.location}:** ${t(profile.location, locale)}`);
  lines.push(`- **${h.availability}:** ${t(profile.availability.label, locale)}`);
  lines.push(`- **${h.email}:** ${profile.contact.email}`);
  lines.push(`- **${h.website}:** ${baseUrl}`);
  lines.push(`- **${h.github}:** ${profile.contact.github}`);
  lines.push(`- **${h.linkedin}:** ${profile.contact.linkedin}`);
  lines.push('');

  lines.push(`## ${h.summary}`);
  lines.push('');
  lines.push(t(profile.summary, locale));
  lines.push('');

  lines.push(`## ${h.skills}`);
  lines.push('');
  for (const category of skills.categories) {
    lines.push(`- **${t(category.name, locale)}:** ${category.items.join(', ')}`);
  }
  lines.push('');

  lines.push(`## ${h.experience}`);
  lines.push('');
  for (const job of experience.work) {
    const companyHeading = job.companyUrl ? `[${job.company}](${job.companyUrl})` : job.company;
    lines.push(`### ${t(job.role, locale)} — ${companyHeading}`);
    lines.push(`*${formatRange(job.startDate, job.endDate, locale)} | ${t(job.location, locale)}*`);
    lines.push('');
    lines.push(t(job.summary, locale));
    lines.push('');
    for (const bullet of tList(job.highlights, locale)) {
      lines.push(`- ${bullet}`);
    }
    if (job.technologies?.length) {
      lines.push(`- **${h.stack}:** ${job.technologies.join(', ')}`);
    }
    lines.push('');
  }

  lines.push(`## ${h.projects}`);
  lines.push('');
  for (const project of projects.items) {
    lines.push(`### ${t(project.title, locale)} (${project.year})`);
    lines.push('');
    lines.push(t(project.summary, locale));
    lines.push('');
    lines.push(`- **${h.impact}:** ${t(project.impact, locale)}`);
    lines.push(`- **${h.stack}:** ${project.technologies.join(', ')}`);
    const linkParts = [];
    if (project.links?.demo) linkParts.push(`[${h.demo}](${project.links.demo})`);
    if (project.links?.repo) linkParts.push(`[${h.source}](${project.links.repo})`);
    if (linkParts.length > 0) {
      lines.push(`- **Links:** ${linkParts.join(' · ')}`);
    }
    lines.push('');
  }

  lines.push(`## ${h.education}`);
  lines.push('');
  for (const edu of experience.education) {
    lines.push(`- **${t(edu.degree, locale)}**, ${edu.institution} (${edu.startYear}–${edu.endYear}, ${t(edu.location, locale)})`);
    if (edu.details) {
      lines.push(`  - ${t(edu.details, locale)}`);
    }
  }
  lines.push('');

  if (experience.certifications?.length) {
    lines.push(`## ${h.certifications}`);
    lines.push('');
    for (const cert of experience.certifications) {
      const label = cert.url ? `[${cert.name}](${cert.url})` : cert.name;
      const yearSuffix = cert.year && cert.year.trim().length > 0 ? ` (${cert.year.trim()})` : '';
      lines.push(`- ${label} — ${cert.issuer}${yearSuffix}`);
    }
    lines.push('');
  }

  if (skills.fieldSkills?.length) {
    lines.push(`## ${h.fieldSkills}`);
    lines.push('');
    for (const item of skills.fieldSkills) {
      lines.push(`- **${t(item.title, locale)}:** ${t(item.details, locale)}`);
    }
    lines.push('');
  }

  if (experience.languages?.length) {
    lines.push(`## ${h.languages}`);
    lines.push('');
    for (const lang of experience.languages) {
      lines.push(`- **${t(lang.name, locale)}:** ${t(lang.level, locale)}`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push(`*${h.generatedNote} Canonical index: ${baseUrl}/llms.txt*`);
  lines.push('');

  return lines.join('\n');
}

function buildLlmsTxt({ profile, skills, projects, experience }) {
  const baseUrl = profile.siteUrl.replace(/\/+$/, '');
  const currentRole = experience.work[0];
  const featuredProjects = projects.items.filter((p) => p.featured);

  const lines = [
    `# ${profile.name} — ${t(profile.role, 'en')}`,
    '',
    `> ${t(profile.summary, 'en')}`,
    '',
    '## Quick Facts',
    '',
    `- Name: ${profile.name}`,
    `- Role: ${t(profile.role, 'en')} (${t(profile.role, 'es')})`,
    `- Location: ${t(profile.location, 'en')}`,
    `- Availability: ${t(profile.availability.label, 'en')}`,
    currentRole
      ? `- Current Position: ${t(currentRole.role, 'en')} at ${currentRole.company} (${formatRange(currentRole.startDate, currentRole.endDate, 'en')})`
      : null,
    `- Languages: ${experience.languages.map((l) => `${t(l.name, 'en')} (${t(l.level, 'en')})`).join(', ')}`,
    `- Email: ${profile.contact.email}`,
    `- GitHub: ${profile.contact.github}`,
    `- LinkedIn: ${profile.contact.linkedin}`,
    '',
    '## Core Skills',
    '',
    ...skills.categories.map((cat) => `- ${t(cat.name, 'en')}: ${cat.items.join(', ')}`),
    '',
    '## Machine-Readable CV Exports',
    '',
    `- [Full CV in English (Markdown)](${baseUrl}/cv-en.md): Complete structured resume including experience, skills, projects, and education.`,
    `- [CV Completo en Español (Markdown)](${baseUrl}/cv-es.md): Currículum completo en español en formato Markdown limpio.`,
    '',
    '## Key Pages',
    '',
    `- [Home (EN)](${baseUrl}/): Executive summary, highlights, and featured work.`,
    `- [CV / Experience (EN)](${baseUrl}/cv): Interactive and print-ready curriculum vitae.`,
    `- [Projects (EN)](${baseUrl}/projects): Selected software engineering and AI tooling projects.`,
    `- [Contact & AI Resources (EN)](${baseUrl}/contact): Contact channels and direct downloads for Markdown CVs and llms.txt.`,
    `- [Inicio (ES)](${baseUrl}/es/): Resumen ejecutivo y proyectos destacados en español.`,
    `- [CV / Experiencia (ES)](${baseUrl}/es/cv): Currículum interactivo en español.`,
    '',
    '## Featured Projects',
    '',
    ...featuredProjects.map(
      (p) =>
        `- ${t(p.title, 'en')} (${p.year}): ${t(p.summary, 'en')} Stack: ${p.technologies.join(', ')}.`,
    ),
    '',
  ].filter((line) => line !== null);

  return lines.join('\n');
}

function main() {
  const data = {
    profile: readJson('profile.json'),
    experience: readJson('experience.json'),
    skills: readJson('skills.json'),
    projects: readJson('projects.json'),
  };

  fs.mkdirSync(publicDir, { recursive: true });

  const cvEn = buildCvMarkdown('en', data);
  const cvEs = buildCvMarkdown('es', data);
  const llmsTxt = buildLlmsTxt(data);

  fs.writeFileSync(path.join(publicDir, 'cv-en.md'), cvEn, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'cv-es.md'), cvEs, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf-8');

  console.log('[generate-docs] Generated public/cv-en.md, public/cv-es.md, and public/llms.txt');
}

main();
