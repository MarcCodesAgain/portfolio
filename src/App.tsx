import type { ReactNode } from 'react';
import { earlierExperience, experience, profile, projects, skills } from './content';
import type { Link, Project, Role } from './content';

function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`text-accent underline-offset-4 hover:underline ${className}`}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-20">
      <h2 id={id} className="mb-8 text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function LinkList({ links }: { links: Link[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1">
      {links.map((link) => (
        <li key={link.href}>
          <ExternalLink href={link.href} className="font-medium">{link.label}</ExternalLink>
        </li>
      ))}
    </ul>
  );
}

function ProjectEntry({ project, priority }: { project: Project; priority: boolean }) {
  const [primary] = project.links;
  return (
    <article className="flex flex-col gap-4">
      <a
        href={primary.href}
        target="_blank"
        rel="noreferrer"
        className="block overflow-hidden rounded-xl border border-line bg-image-bg transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none"
        aria-label={`${project.name}: ${primary.label}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={1000}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </a>
      <div>
        <h3 className="text-lg font-semibold">{project.name}</h3>
        <p className="text-muted">{project.summary}</p>
        <p className="mt-2 leading-relaxed text-muted">{project.details}</p>
        <p className="mt-2 text-sm text-faint">
          Built with {project.stack.join(', ')}.{project.note && ` ${project.note}`}
        </p>
      </div>
      <LinkList links={project.links} />
    </article>
  );
}

function years(role: Role): string {
  if (role.end === role.start) return role.start;
  return `${role.start} – ${role.end ?? 'Present'}`;
}

function RoleEntry({ role }: { role: Role }) {
  return (
    <li className="grid gap-1 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6">
      <p className="text-sm tabular-nums text-faint sm:pt-0.5">{years(role)}</p>
      <div>
        <p className="font-medium">
          {role.title}
          <span className="text-muted">, {role.company}</span>
        </p>
        {role.location && <p className="text-sm text-faint">{role.location}</p>}
        {role.highlights && role.highlights.length > 0 && (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted marker:text-faint">
            {role.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        )}
      </div>
    </li>
  );
}

export default function App() {
  const contactLinks: Link[] = [
    profile.links.email && { label: 'Email', href: `mailto:${profile.links.email}` },
    profile.links.linkedin && { label: 'LinkedIn', href: profile.links.linkedin },
    profile.links.github && { label: 'GitHub', href: profile.links.github },
  ].filter((link): link is Link => Boolean(link));

  return (
    <div className="mx-auto max-w-[680px] px-5 pb-16 pt-16 sm:pt-24">
      <header>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
        <p className="mt-3 text-lg text-muted">
          {profile.role} based in {profile.location}. {profile.focus}.
        </p>
        <div className="mt-6 space-y-4 text-lg leading-relaxed">
          {profile.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <nav aria-label="Contact" className="mt-6">
          <LinkList links={contactLinks} />
        </nav>
      </header>

      <main>
        <Section id="projects" title="Projects">
          <div className="space-y-16">
            {projects.map((project, i) => (
              <ProjectEntry key={project.name} project={project} priority={i === 0} />
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="space-y-6">
            {experience.map((role) => <RoleEntry key={`${role.company}-${role.start}`} role={role} />)}
          </ol>
          <p className="mt-6 text-sm text-faint sm:pl-[144px]">{earlierExperience}</p>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-3">
            {skills.map((group) => (
              <div key={group.name} className="grid gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6">
                <dt className="text-sm text-faint sm:pt-0.5">{group.name}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer className="mt-24 border-t border-line pt-8">
        <p className="text-lg font-semibold">Let's talk</p>
        <p className="mt-1 text-muted">The quickest way to reach me:</p>
        <div className="mt-4">
          <LinkList links={contactLinks} />
        </div>
        <p className="mt-10 text-sm text-faint">Built with React, TypeScript and Tailwind CSS.</p>
      </footer>
    </div>
  );
}
