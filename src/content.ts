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
  focus: 'I build products end to end, from the problem to the shipped interface',
  location: 'the Barcelona area',
  intro: [
    'I lead frontend at The Knot Worldwide, in a cross-functional team of 8 that works with product and design from scoping to release. I built the frontend of a new multi-brand platform from scratch and set the team’s standards for testing, accessibility and performance.',
    'At adidas I took an internal CMS from development to launch, prioritising features with its stakeholders. Before that I led a frontend team at Elements Interactive and taught web development for three years.',
    'I also build small products of my own, deciding what to build, what to leave out and how to tell whether it works. That part of the job, where product and engineering meet, is the one I enjoy most.',
  ],
  links: {
    github: 'https://github.com/MarcCodesAgain',
    linkedin: 'https://www.linkedin.com/in/marcllopisruiz/',
    email: '', // TODO: add the address you want public (shown as a mailto link)
  },
};

export const projects: Project[] = [
  {
    name: 'UnityUI Studio',
    summary: 'AI-generated screens that stay inside a design system.',
    details:
      'AI tools that generate UI tend to ignore the design system a team already has. Here Claude Haiku can only use UnityUI components: you describe a screen, it streams in live, and it exports as React code. I treated quality and cost as product requirements: an eval suite of 12 prompts went from 8 to 12 passing as I reworked the components and the prompt, each screen costs under $0.001, and rate limits keep the public demo cheap to run.',
    stack: ['React', 'TypeScript', 'Claude API', 'Zod', 'Vercel Functions', 'Vitest'],
    image: '/projects/unityui-studio.webp',
    imageAlt: 'UnityUI Studio with a prompt panel on the left and a generated pricing page with three plan cards on the right',
    links: [
      { label: 'Try it', href: 'https://unityui-studio.vercel.app' },
      { label: 'Code', href: 'https://github.com/MarcCodesAgain/unityui-studio' },
    ],
  },
  {
    name: 'BudgetLens',
    summary: 'Personal finance from the file your bank already gives you.',
    details:
      'Built for a concrete user: a Banco Sabadell customer who wants to know where the money goes without handing over bank passwords. It sorts transactions into categories, forecasts the bills still to come and flags a charge that arrives higher than usual. I scoped the public version as a no-signup demo so it never stores strangers’ financial data; the multi-tenant Supabase backend, with row-level security and integration tests, is ready to switch on.',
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
    summary: 'A design system, built and maintained like a product.',
    details:
      '18 accessible components with design tokens and full TypeScript types, published on npm as @marcllopis/unityui, documented in Storybook and covered by 241 tests. It also powers UnityUI Studio, which is the real test of whether its API holds up.',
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
    summary: 'A gym logbook designed around bad signal.',
    details:
      'Gyms often have no signal, and nobody wants another account. So Forge is local-first: no sign-up, it works offline and a backup moves your data to a new phone. Every set comes pre-filled with your target and last result, and the rest timer starts on its own. One Expo codebase ships an Android app and an installable web app.',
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
      'Took the internal CMS from active development to production launch, prioritising features with its stakeholders and leading a team of 3 developers.',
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
  { name: 'Product', items: ['Scoping and prioritisation', 'Working with product and design', 'Shipping end to end', 'Evaluating AI features'] },
  { name: 'Core', items: ['TypeScript', 'JavaScript (ES6+)', 'HTML', 'CSS'] },
  { name: 'Frameworks', items: ['React', 'Next.js', 'React Native', 'Redux', 'React Query'] },
  { name: 'Styling and design systems', items: ['Tailwind CSS', 'styled-components', 'CSS Modules', 'MUI', 'Storybook'] },
  { name: 'Testing', items: ['Vitest', 'Jest', 'React Testing Library', 'Playwright', 'Cypress'] },
  { name: 'Performance and accessibility', items: ['Core Web Vitals', 'Bundle optimisation', 'WCAG'] },
  { name: 'Backend and tooling', items: ['Node.js', 'REST', 'GraphQL', 'SQL', 'Supabase', 'Vite', 'CI/CD'] },
  { name: 'AI', items: ['Claude API', 'Prompt design', 'Evals', 'AI-assisted development (Claude, GitHub Copilot)'] },
  { name: 'Ways of working', items: ['Code review', 'Mentoring', 'Scrum'] },
];
