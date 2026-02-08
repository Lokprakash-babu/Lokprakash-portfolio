import {
  experience,
  profile,
  projects,
  skills,
  solutions,
  stats,
  writing,
  writingProfiles,
} from "./portfolio-data";

export default function Home() {
  return (
    <div className="page">
      <header className="top">
        <a href="#home" className="identity">
          {profile.name}
        </a>
        <nav aria-label="Primary">
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#writing">Writing</a>
          <a href="#approach">Approach</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="content">
        <section id="home" className="section intro">
          <p className="label">Portfolio</p>
          <h1>{profile.headline}</h1>
          <p className="lead">
            {profile.bio} I am currently based in {profile.location}, building
            products that are practical, reliable, and human.
          </p>
          <div className="links-inline">
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.links.blog} target="_blank" rel="noopener noreferrer">
              Blog
            </a>
            <a href={profile.links.x} target="_blank" rel="noopener noreferrer">
              X
            </a>
          </div>
          <ul className="numbers">
            {stats.map((item) => (
              <li key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="section">
          <div className="section-head mb-8">
            <p className="label">Professional Experience</p>
            <h2>Roles that shaped how I build</h2>
          </div>
          <div className="relative space-y-6 pl-7 before:absolute before:bottom-4 before:left-2 before:top-4 before:w-px before:bg-zinc-300">
            {experience.map((item, index) => (
              <article
                className="relative rounded-2xl border border-zinc-300/80 bg-white/90 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
                key={`${item.company}-${item.role}`}
              >
                <span className="absolute -left-11 top-6 grid h-6 w-6 place-items-center rounded-full border border-zinc-300 bg-[#f7f6f2] text-[10px] font-semibold tracking-[0.12em] text-zinc-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[1.28rem] leading-tight">{item.role}</h3>
                  <span className="rounded-full border border-zinc-300 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-[0.93rem] text-zinc-500">{item.company}</p>
                <p className="mt-3 text-[1rem] leading-7 text-zinc-700">{item.impact}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-[0.74rem] text-zinc-600"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <div className="section-head mb-8">
            <p className="label">Selected Work</p>
            <h2>Things I built and cared about deeply</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <article
                className="group relative overflow-hidden rounded-2xl border border-zinc-300/80 bg-gradient-to-br from-white to-[#f3f1eb] p-6 shadow-[0_10px_26px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:border-zinc-400 hover:shadow-[0_16px_34px_rgba(15,23,42,0.09)]"
                key={project.name}
              >
                <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-blue-100/40 opacity-80 transition group-hover:opacity-100" />
                <div className="relative z-[1] flex h-full flex-col">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[1.1rem] font-medium text-zinc-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-right text-[0.7rem] uppercase tracking-[0.1em] text-zinc-500">
                      {project.stack}
                    </p>
                  </div>
                  <h3 className="mt-3 text-[1.4rem] leading-tight">{project.name}</h3>
                  <p className="mt-3 text-[1rem] leading-7 text-zinc-700">{project.summary}</p>
                  {(project.repoUrl || project.blogUrl) && (
                    <a
                      href={project.repoUrl ?? project.blogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1f5d8d]"
                    >
                      {project.repoUrl ? "View repository" : "View write-up"}
                      <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="writing" className="section">
          <div className="section-head mb-8">
            <p className="label">Writing</p>
            <h2>Build notes and lessons from real projects</h2>
          </div>
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              {writingProfiles.map((platform) => (
                <a
                  key={platform.platform}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-zinc-300 bg-white/85 p-5 shadow-[0_8px_20px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
                >
                  <p className="text-[0.7rem] uppercase tracking-[0.14em] text-zinc-500">
                    {platform.platform}
                  </p>
                  <h3 className="mt-2 text-[1.2rem]">{platform.handle}</h3>
                  <span className="mt-2 block text-[0.95rem] leading-7 text-zinc-600">
                    {platform.description}
                  </span>
                </a>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {writing.map((article, index) => (
                <a
                  key={article.title}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group overflow-hidden rounded-2xl border border-zinc-300 bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:border-zinc-400 hover:shadow-[0_16px_30px_rgba(15,23,42,0.08)] ${
                    index === 0 ? "md:col-span-2 md:p-6" : ""
                  }`}
                >
                  <p className="text-[0.7rem] uppercase tracking-[0.14em] text-zinc-500">
                    {article.publication}
                  </p>
                  <h3 className="mt-3 text-[1.2rem] leading-snug">{article.title}</h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#1f5d8d]">
                    Read article
                    <span
                      className="transition group-hover:translate-x-0.5"
                      aria-hidden
                    >
                      →
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="section">
          <div className="section-head">
            <p className="label">Approach</p>
            <h2>How I like to work</h2>
          </div>
          <div className="columns">
            <article>
              <h3>Craft</h3>
              <ul>
                {skills.map((group) =>
                  group.items.map((item) => <li key={item}>{item}</li>),
                )}
              </ul>
            </article>
            <article>
              <h3>Problem Spaces</h3>
              <ul>
                {solutions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>What shaped me</h3>
              <ul>
                {experience.map((item) => (
                  <li key={item.company}>{item.impact}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact">
          <p className="label">Contact</p>
          <h2>Let&apos;s build something meaningful.</h2>
          <p className="lead">
            If your team values thoughtful engineering and clear product
            direction, I&apos;d love to connect.
          </p>
          <div className="links-inline">
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.links.blog} target="_blank" rel="noopener noreferrer">
              Hashnode
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
