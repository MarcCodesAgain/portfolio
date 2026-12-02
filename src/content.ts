// Everything the page says lives here. Edit this file to update the portfolio;
// the components only lay it out. Optional fields that are left empty are not
// rendered, so a missing link never shows up as a broken one.

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  summary: string;
  details: string;
  stack: string[];
  /** Shown after the stack, e.g. the interface language when it is not English. */
  note?: string;
  image: string;
  imageAlt: string;
  links: Link[];
}

export interface Role {
  title: string;
  company: string;
  start: string;
  end: string | null; // null = current role
  location?: string;
  highlights?: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const profile = {
  name: 'Marc Llopis',
  role: 'Lead Frontend Developer',
  focus: 'React, TypeScript and Next.js, with a focus on design systems and web performance',
  location: 'the Barcelona area',
  intro: [
    'I lead frontend at The Knot Worldwide, where I built the frontend of a new multi-brand platform from scratch and set the team’s standards for testing, accessibility and performance.',
    'Before that I shipped an internal CMS at adidas, led a frontend team at Elements Interactive, and spent three years teaching web development bootcamps at Ironhack and Wild Code School.',
  ],
  links: {
    github: 'https://github.com/MarcCodesAgain',
    linkedin: 'https://www.linkedin.com/in/marcllopisruiz/',
    email: '', // TODO: add the address you want public (shown as a mailto link)
  },
};

export const projects: Project[] = [
  {
    name: 'BudgetLens',
    summary: 'Personal finance from your bank statement.',
    details:
      'Import your bank export and see where the money goes each month, which bills are still to come and when one arrives higher than usual. The public site is a no-signup demo that runs fully in the browser, so it never stores anyone’s data. Accounts run on a multi-tenant Supabase backend with row-level security, covered by integration tests against a real database, and switch on with your own Supabase project.',
    stack: ['React', 'TypeScript', 'TanStack Query', 'Supabase', 'Vitest'],
    image: '/projects/budgetlens.webp',
    imageAlt: 'BudgetLens landing page: a raw bank statement line turned into a categorised transaction with an unusual-charge warning',
    links: [
      { label: 'Live demo', href: 'https://budgetlens-seven.vercel.app/demo' },
      { label: 'Code', href: 'https://github.com/MarcCodesAgain/budgetlens' },
    ],
  },
  {
    name: 'UnityUI',
    summary: 'A Swiss-style React design system on npm.',
    details:
      '18 accessible components, design tokens and full TypeScript types, documented in Storybook and covered by 241 tests. Published as @marcllopis/unityui, with a demo app that installs it straight from npm.',
    stack: ['React', 'TypeScript', 'styled-components', 'Storybook', 'Vitest'],
    image: '/projects/unityui.webp',
    imageAlt: 'UnityUI component showcase with buttons and typography in a black-and-white Swiss style',
    links: [
      { label: 'Demo', href: 'https://unity-ui-demo-repository.vercel.app' },
      { label: 'Storybook', href: 'https://main--6a3ecef7019c1a5d67a81d71.chromatic.com' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@marcllopis/unityui' },
      { label: 'Code', href: 'https://github.com/MarcCodesAgain/UnityUI' },
    ],
  },
  {
    name: 'Forge',
    summary: 'A gym logbook for Android, iPhone and the web.',
    details:
      'Plan routines, log every set with an automatic rest timer and track records, volume and streaks. Local-first by design: no account, works with no signal, and backups move your data to a new phone. One Expo codebase ships an Android app and an installable web app.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'Vitest'],
    image: '/projects/forge.webp',
    imageAlt: 'Forge landing page with the dark, orange-accented app running inside a phone frame',
    links: [
      { label: 'Website', href: 'https://forge-nine-sigma.vercel.app' },
      { label: 'Android app', href: 'https://github.com/MarcCodesAgain/forge/releases/latest/download/forge.apk' },
      { label: 'Code', href: 'https://github.com/MarcCodesAgain/forge' },
    ],
  },
];

export const experience: Role[] = [
  {
    title: 'Lead Frontend Developer',
    company: 'The Knot Worldwide',
    start: '2023',
    end: null,
    location: 'Remote',
    highlights: [
      'Lead the frontend of a new multi-brand platform, built from scratch, that unifies several company brands into one codebase.',
      'Introduced TypeScript and a testing strategy (Jest, React Testing Library) from day one, reducing regressions in production.',
      'Drive technical decisions for a cross-functional team of 8, working with product and design from scoping to release.',
      'Set code review, accessibility and performance standards, and contribute to the internal design system in Storybook.',
    ],
  },
  {
    title: 'Frontend Software Engineer',
    company: 'adidas',
    start: '2022',
    end: '2023',
    location: 'Remote',
    highlights: [
      'Took the internal CMS from active development to production launch, leading a team of 3 developers.',
      'Contributed to the adidas Design System and set frontend best practices for consistency across teams.',
      'Mentored junior engineers on code standards and component patterns.',
    ],
  },
  {
    title: 'Lead Instructor and Developer',
    company: 'Wild Code School',
    start: '2019',
    end: '2022',
    location: 'Barcelona',
    highlights: [
      'Led 4 full-time web development bootcamps (React, Redux, Node, SQL) for cohorts of 10–20 students.',
      'Guided real client projects from idea to delivery, acting as Scrum Master.',
      'Built and improved the school’s internal platform with developers across Europe.',
    ],
  },
  {
    title: 'Frontend Developer',
    company: 'Elements Interactive',
    start: '2017',
    end: '2019',
    location: 'Barcelona',
    highlights: [
      'Led the frontend team on the main application for one of the company’s key clients, in the Netherlands.',
      'Set up a scalable frontend architecture with React, Redux, GraphQL and styled-components.',
      'Helped design the company’s career growth framework.',
    ],
  },
  {
    title: 'Bootcamp Instructor',
    company: 'Ironhack',
    start: '2017',
    end: '2017',
    location: 'Barcelona',
    highlights: [
      'Helped launch Ironhack Barcelona’s first JavaScript (MEAN stack) bootcamp.',
      'Mentored students daily and reviewed their code with a focus on best practices.',
    ],
  },
];

/** One line for the roles before 2017, so the timeline stays focused. */
export const earlierExperience =
  'Earlier, from 2013 to 2016: frontend and email development at Splio and ABA English, and web design at the Universitat Oberta de Catalunya.';

export const skills: SkillGroup[] = [
  { name: 'Core', items: ['TypeScript', 'JavaScript (ES6+)', 'HTML', 'CSS'] },
  { name: 'Frameworks', items: ['React', 'Next.js', 'React Native', 'Redux', 'React Query'] },
  { name: 'Styling and design systems', items: ['Tailwind CSS', 'styled-components', 'CSS Modules', 'MUI', 'Storybook'] },
  { name: 'Testing', items: ['Vitest', 'Jest', 'React Testing Library', 'Playwright', 'Cypress'] },
  { name: 'Performance and accessibility', items: ['Core Web Vitals', 'Bundle optimisation', 'WCAG'] },
  { name: 'Backend and tooling', items: ['Node.js', 'REST', 'GraphQL', 'SQL', 'Supabase', 'Vite', 'CI/CD'] },
  { name: 'Ways of working', items: ['Code review', 'Mentoring', 'Scrum', 'AI-assisted development (Claude, GitHub Copilot)'] },
];
