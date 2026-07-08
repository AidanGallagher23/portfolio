/**
 * Global site/identity config. Everything personal lives here or in
 * the per-section data files — never in components.
 */
export const site = {
  name: 'Aidan Gallagher',
  // REPLACE ME if the inferred name is wrong
  shortName: 'Aidan',
  tagline: 'Computer Science & Physics · University of San Diego',
  email: 'aidangallagher@sandiego.edu',
  // REPLACE ME with your actual GitHub username
  githubUsername: 'REPLACE-ME-github-username',
  githubUrl: 'https://github.com/REPLACE-ME-github-username',
  // REPLACE ME with your LinkedIn URL
  linkedinUrl: 'https://www.linkedin.com/in/REPLACE-ME',
  /** Put your resume at /public/resume.pdf */
  resumePath: '/resume.pdf',
  bio:
    'I study Computer Science and Physics at the University of San Diego, ' +
    'where I work on SCALESim — a simulator for SCALES, a next-generation ' +
    'exoplanet spectroscopy instrument. Outside of research I run Torrey ' +
    'Studio, a software studio I founded. ' +
    'REPLACE ME: add a sentence on interests and career goals (grad school, ' +
    'research areas, what you want visitors to take away).',
  location: 'San Diego, CA',
} as const
